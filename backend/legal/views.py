from rest_framework import viewsets
from .models import ContractTemplate, Dispute
from .serializers import ContractTemplateSerializer, DisputeSerializer

class ContractTemplateViewSet(viewsets.ModelViewSet):
    queryset = ContractTemplate.objects.all().order_by("-created_at")
    serializer_class = ContractTemplateSerializer

class DisputeViewSet(viewsets.ModelViewSet):
    queryset = Dispute.objects.all().order_by("-created_at")
    serializer_class = DisputeSerializer
