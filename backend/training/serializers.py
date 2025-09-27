from rest_framework import serializers
from .models import Category, Tutorial, Progress

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "description"]

class TutorialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tutorial
        fields = ["id", "category", "title", "description", "ar_link", "video_link", "created_at"]

class ProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Progress
        fields = ["id", "user_id", "tutorial", "percent_complete", "updated_at"]
