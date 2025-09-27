from rest_framework import serializers
from .models import Employer, Job, Application

class EmployerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employer
        fields = ["id", "name", "contact"]

class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = ["id", "employer", "title", "description", "location", "salary", "created_at"]

class ApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = ["id", "job", "user_id", "cover_letter", "created_at"]
