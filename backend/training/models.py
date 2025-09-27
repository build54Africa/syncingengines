from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name

class Tutorial(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="tutorials")
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    ar_link = models.URLField(blank=True, null=True)
    video_link = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Progress(models.Model):
    user_id = models.IntegerField()
    tutorial = models.ForeignKey(Tutorial, on_delete=models.CASCADE)
    percent_complete = models.IntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)
