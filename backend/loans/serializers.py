# loans/serializers.py
from rest_framework import serializers
from .models import LoanAssessment

class LoanAssessmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = LoanAssessment
        fields = ["id", "user", "uploaded_statement", "trust_score", "status", "breakdown", "created_at"]
        read_only_fields = ["trust_score", "status", "breakdown", "created_at"]
