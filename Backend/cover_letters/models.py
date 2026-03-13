from django.db import models
from django.contrib.auth.models import User


class CoverLetter(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="cover_letters",
    )
    title = models.CharField(max_length=255, default="Untitled Cover Letter")
    template_name = models.CharField(max_length=100, default="formal-letter")

    data = models.JSONField(default=dict, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title