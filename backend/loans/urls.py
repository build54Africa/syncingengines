# loans/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import LoanAssessmentViewSet

router = DefaultRouter()
router.register("", LoanAssessmentViewSet, basename="assessments")

urlpatterns = [
    path("", include(router.urls)),
]
