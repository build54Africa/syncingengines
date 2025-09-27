from rest_framework.routers import DefaultRouter
from .views import ClinicViewSet
from django.urls import path, include

router = DefaultRouter()
router.register("", ClinicViewSet, basename="clinics")

urlpatterns = [path("", include(router.urls))]
