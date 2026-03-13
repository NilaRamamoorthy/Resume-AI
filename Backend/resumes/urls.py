from django.urls import path
from .views import ResumeListCreateView, ResumeDetailView, download_resume_pdf

urlpatterns = [
    path("", ResumeListCreateView.as_view()),
    path("<int:pk>/", ResumeDetailView.as_view()),
    path("<int:pk>/download-pdf/", download_resume_pdf),
]