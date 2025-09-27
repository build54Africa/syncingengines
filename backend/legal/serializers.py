from rest_framework import serializers
from .models import ContractTemplate, Dispute

class ContractTemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContractTemplate
        fields = ["id", "title", "content", "created_at"]

class DisputeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Dispute
        fields = ["id", "user_id", "title", "description", "created_at", "resolved"]
