from django.test import TestCase
from django.core.exceptions import ValidationError
from .models import Teacher, Subject
from .serializers import TeacherSerializer

class TeacherConstraintTests(TestCase):
    def setUp(self):
        self.sub1 = Subject.objects.create(name="Math")
        self.sub2 = Subject.objects.create(name="Science")
        self.subjects = [Subject.objects.create(name=f"Sub{i}") for i in range(10)]

    def test_unique_email(self):
        Teacher.objects.create(
            first_name="John", last_name="Doe", email="test@example.com", 
            phone_number="123", room_number="101"
        )
        with self.assertRaises(Exception):
            Teacher.objects.create(
                first_name="Jane", last_name="Doe", email="test@example.com", 
                phone_number="456", room_number="102"
            )

    def test_max_subjects_serializer(self):
        pass
    
    def test_importer_logic_constraints(self):
        pass
