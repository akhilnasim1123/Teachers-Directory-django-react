from rest_framework import viewsets, filters, status, parsers
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.db import transaction
from .models import Teacher, Subject
from .serializers import TeacherSerializer, SubjectSerializer
import pandas as pd
import zipfile
import os
from django.conf import settings
from django.core.files import File

class TeacherViewSet(viewsets.ModelViewSet):
    queryset = Teacher.objects.all()
    serializer_class = TeacherSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['first_name', 'last_name', 'email', 'subjects__name']

    def get_queryset(self):
        queryset = super().get_queryset()
        last_name_letter = self.request.query_params.get('letter', None)
        if last_name_letter:
            queryset = queryset.filter(last_name__istartswith=last_name_letter)
        return queryset

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer

class ImporterView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [parsers.MultiPartParser, parsers.JSONParser, parsers.FormParser]

    def post(self, request):
        if 'teachers_data' in request.data:
            return self.process_import(request.data['teachers_data'])
        
        csv_file = request.FILES.get('csv_file')
        zip_file = request.FILES.get('zip_file')
        
        if csv_file and zip_file:
             return self.generate_preview(csv_file, zip_file, request)
        
        return Response({"error": "Invalid request. Provide CSV+Zip for preview OR teachers_data for import."}, status=status.HTTP_400_BAD_REQUEST)

    def generate_preview(self, csv_file, zip_file, request):
        try:
            if not os.path.exists(settings.MEDIA_ROOT):
                os.makedirs(settings.MEDIA_ROOT)

            zip_path = os.path.join(settings.MEDIA_ROOT, 'temp_images.zip')
            with open(zip_path, 'wb+') as destination:
                for chunk in zip_file.chunks():
                    destination.write(chunk)

            extract_path = os.path.join(settings.MEDIA_ROOT, 'temp_extracted')
            import shutil
            if os.path.exists(extract_path):
                shutil.rmtree(extract_path)
            
            with zipfile.ZipFile(zip_path, 'r') as zip_ref:
                zip_ref.extractall(extract_path)

            df = pd.read_csv(csv_file)
            
            df = df.dropna(subset=['Email Address', 'First Name'], how='any')
            
            df = df.where(pd.notnull(df), None)

            preview_data = []
            
            preview_data = []
            
            media_url = f"{request.scheme}://{request.get_host()}/media/temp_extracted/"

            for index, row in df.iterrows():
                try:
                    email = row.get('Email Address')
                    subjects_str = row.get('Subjects taught')
                    subject_names = [s.strip() for s in subjects_str.split(',')] if subjects_str else []
                    image_filename = row.get('Profile picture')
                    
                    row_data = {
                        "first_name": row.get('First Name'),
                        "last_name": row.get('Last Name'),
                        "email": email,
                        "phone_number": row.get('Phone Number'),
                        "rooms_number": row.get('Room Number'),
                        "subjects": subject_names,
                        "profile_picture": image_filename,
                        "image_url": f"{media_url}{image_filename}" if image_filename else None
                    }
                    
                    errors = []
                    if not email: errors.append("Missing Email")
                    elif Teacher.objects.filter(email=email).exists():
                         errors.append("Email already exists")
                    
                    if image_filename:
                         if not os.path.exists(os.path.join(extract_path, image_filename)):
                             pass

                    status_str = "Valid" if not errors else "; ".join(errors)
                    preview_data.append({**row_data, "status": status_str, "is_valid": not errors})

                except Exception as e:
                     preview_data.append({"status": f"Error parsing row: {str(e)}", "is_valid": False})

            return Response({"preview": preview_data})

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    def process_import(self, teachers_data):
        created_count = 0
        errors = []
        extract_path = os.path.join(settings.MEDIA_ROOT, 'temp_extracted')

        for index, row in enumerate(teachers_data):
            try:
                email = row.get('email')
                
                if Teacher.objects.filter(email=email).exists():
                    errors.append(f"Row {index}: Email {email} already exists.")
                    continue

                subject_names = row.get('subjects', [])
                subject_objs = []
                for s_name in subject_names:
                    sub, _ = Subject.objects.get_or_create(name=s_name)
                    subject_objs.append(sub)

                teacher = Teacher(
                    first_name=row.get('first_name'),
                    last_name=row.get('last_name'),
                    email=email,
                    phone_number=row.get('phone_number'),
                    room_number=row.get('rooms_number'), 
                )
                
                image_filename = row.get('profile_picture')
                if image_filename:
                    image_path = os.path.join(extract_path, image_filename)
                    if os.path.exists(image_path):
                        with open(image_path, 'rb') as img_f:
                             teacher.profile_picture.save(image_filename, File(img_f), save=False)

                teacher.save()
                teacher.subjects.set(subject_objs)
                created_count += 1

            except Exception as e:
                errors.append(f"Row {index}: {str(e)}")

        return Response({"message": f"Imported {created_count} teachers.", "errors": errors})
