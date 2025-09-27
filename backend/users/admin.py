from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
        ("Gigmate Info", {"fields": ("phone", "id_number", "skills", "earnings_history", "trust_score", "preferred_language", "consent_given")}),
    )
