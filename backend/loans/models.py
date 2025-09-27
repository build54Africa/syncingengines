# loans/models.py
from django.db import models
from django.conf import settings

STATUS_CHOICES = [
    ("high", "High Credibility"),
    ("medium", "Medium Risk"),
    ("low", "Low Credibility"),
]

class LoanAssessment(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="assessments")
    uploaded_statement = models.FileField(upload_to="statements/")
    trust_score = models.IntegerField(default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="low")
    breakdown = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} - {self.trust_score} ({self.status})"
