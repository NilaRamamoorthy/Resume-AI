from django.db import models
from django.contrib.auth.models import User
from resumes.models import Resume


class Job(models.Model):
    title = models.CharField(max_length=255)
    company = models.CharField(max_length=255)
    location = models.CharField(max_length=255)
    description = models.TextField()
    job_type = models.CharField(max_length=100, blank=True)
    apply_url = models.URLField(blank=True)
    posted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.company}"


class JobApplication(models.Model):
    WORK_AUTHORIZATION_CHOICES = (
        ("yes", "Yes"),
        ("no", "No"),
        ("need_sponsorship", "Need Sponsorship"),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="job_applications")
    job = models.ForeignKey(Job, on_delete=models.CASCADE, related_name="applications")
    resume = models.ForeignKey(
        Resume,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="job_applications",
    )

    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=50)
    current_location = models.CharField(max_length=255, blank=True)
    years_of_experience = models.CharField(max_length=50, blank=True)
    linkedin_url = models.URLField(blank=True)
    portfolio_url = models.URLField(blank=True)
    current_company = models.CharField(max_length=255, blank=True)
    current_job_title = models.CharField(max_length=255, blank=True)
    expected_salary = models.CharField(max_length=100, blank=True)
    notice_period = models.CharField(max_length=100, blank=True)
    work_authorization = models.CharField(
        max_length=30,
        choices=WORK_AUTHORIZATION_CHOICES,
        blank=True,
    )
    fit_statement = models.TextField(blank=True)
    agreed_to_terms = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.job.title}"