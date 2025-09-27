from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import EmployerViewSet, JobViewSet, ApplicationViewSet

router = DefaultRouter()
router.register("employers", EmployerViewSet)
router.register("jobs", JobViewSet)
router.register("applications", ApplicationViewSet)

urlpatterns = [path("", include(router.urls))]
