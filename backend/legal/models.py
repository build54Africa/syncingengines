from django.db import models

class ContractTemplate(models.Model):
    title = models.CharField(max_length=255)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class Dispute(models.Model):
    user_id = models.IntegerField()  # simple link to user id; can be FK if prefer
    title = models.CharField(max_length=255)
    description = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    resolved = models.BooleanField(default=False)
