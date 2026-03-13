from django.urls import path
from .views import (
    generate_summary_view,
    improve_bullet_view,
    assistant_reply_view,
    generate_cover_letter_view,
)

urlpatterns = [
    path("generate-summary/", generate_summary_view),
    path("improve-bullet/", improve_bullet_view),
    path("assistant/", assistant_reply_view),
    path("generate-cover-letter/", generate_cover_letter_view),
]