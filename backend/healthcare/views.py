from rest_framework import viewsets
from .models import Clinic
from .serializers import ClinicSerializer

class ClinicViewSet(viewsets.ModelViewSet):
    queryset = Clinic.objects.all().order_by("name")
    serializer_class = ClinicSerializer
