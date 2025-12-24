from django.db import models
from django.core.exceptions import ValidationError

class Subject(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

def validate_max_subjects(subjects):
    if subjects.count() > 5:
        raise ValidationError("A teacher can teach no more than 5 subjects.")

class Teacher(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    profile_picture = models.ImageField(upload_to='profile_pictures/', blank=True, null=True)
    email = models.EmailField(unique=True)
    phone_number = models.CharField(max_length=20)
    room_number = models.CharField(max_length=10)
    subjects = models.ManyToManyField(Subject, blank=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"
