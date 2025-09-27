from rest_framework import serializers
from .models import ContractTemplate, Dispute

# OpenRouter API Key for Mpesa statement analysis
OPENROUTER_API_KEY = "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"

class ContractTemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContractTemplate
        fields = ["id", "title", "content", "created_at"]

class DisputeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Dispute
        fields = ["id", "user_id", "title", "description", "created_at", "resolved"]
