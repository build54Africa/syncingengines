from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ContractTemplateViewSet, DisputeViewSet

router = DefaultRouter()
router.register("templates", ContractTemplateViewSet, basename="templates")
router.register("disputes", DisputeViewSet, basename="disputes")

urlpatterns = [path("", include(router.urls))]
