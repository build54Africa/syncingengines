from django.contrib import admin
from .models import LoanAssessment

@admin.register(LoanAssessment)
class LoanAssessmentAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "trust_score", "status", "created_at")
    readonly_fields = ("created_at",)
