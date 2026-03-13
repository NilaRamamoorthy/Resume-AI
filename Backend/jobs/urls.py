from django.urls import path
from .views import JobListView, JobDetailView, JobApplicationCreateView

urlpatterns = [
    path("", JobListView.as_view()),
    path("<int:pk>/", JobDetailView.as_view()),
    path("<int:pk>/apply/", JobApplicationCreateView.as_view()),
]