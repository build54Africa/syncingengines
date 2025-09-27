from django.db import models

class Employer(models.Model):
    name = models.CharField(max_length=255)
    contact = models.CharField(max_length=120, blank=True)

class Job(models.Model):
    employer = models.ForeignKey(Employer, on_delete=models.CASCADE, related_name="jobs")
    title = models.CharField(max_length=255)
    description = models.TextField()
    location = models.CharField(max_length=255, blank=True)
    salary = models.CharField(max_length=120, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Application(models.Model):
    job = models.ForeignKey(Job, on_delete=models.CASCADE)
    user_id = models.IntegerField()
    cover_letter = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
