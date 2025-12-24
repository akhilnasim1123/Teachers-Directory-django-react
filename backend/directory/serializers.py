from rest_framework import serializers
from .models import Teacher, Subject

class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = ['id', 'name']

class TeacherSerializer(serializers.ModelSerializer):
    subjects = SubjectSerializer(many=True, read_only=True)
    subject_ids = serializers.PrimaryKeyRelatedField(
        many=True, write_only=True, queryset=Subject.objects.all(), source='subjects'
    )

    def validate_subject_ids(self, value):
        if len(value) > 5:
            raise serializers.ValidationError("A teacher can teach no more than 5 subjects.")
        return value

    class Meta:
        model = Teacher
        fields = ['id', 'first_name', 'last_name', 'profile_picture', 'email', 'phone_number', 'room_number', 'subjects', 'subject_ids']
