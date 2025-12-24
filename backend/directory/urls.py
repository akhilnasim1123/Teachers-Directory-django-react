from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TeacherViewSet, SubjectViewSet, ImporterView

router = DefaultRouter()
router.register(r'teachers', TeacherViewSet)
router.register(r'subjects', SubjectViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('import/', ImporterView.as_view(), name='import'),
]
