# users/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

LANG_CHOICES = [
    ("en", "English"),
    ("sw", "Swahili"),
    ("local", "Local"),
]

class User(AbstractUser):
    phone = models.CharField(max_length=20, blank=True, null=True, unique=True)
    id_number = models.CharField(max_length=50, blank=True, null=True, unique=True)
    skills = models.TextField(blank=True)
    earnings_history = models.JSONField(default=dict, blank=True)  # { "2025-01": 10000 }
    trust_score = models.IntegerField(default=0)
    preferred_language = models.CharField(max_length=10, choices=LANG_CHOICES, default="en")
    consent_given = models.BooleanField(default=False)

    def __str__(self):
        return self.username or self.phone or str(self.id)
