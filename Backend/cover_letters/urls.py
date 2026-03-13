from django.urls import path
from .views import (
    CoverLetterListCreateView,
    CoverLetterDetailView,
    download_cover_letter_pdf,
)

urlpatterns = [
    path("", CoverLetterListCreateView.as_view()),
    path("<int:pk>/", CoverLetterDetailView.as_view()),
    path("<int:pk>/download-pdf/", download_cover_letter_pdf),
]