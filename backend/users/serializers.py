# users/serializers.py
from rest_framework import serializers
from .models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "first_name", "last_name", "phone", "id_number",
                  "skills", "earnings_history", "trust_score", "preferred_language", "consent_given"]
