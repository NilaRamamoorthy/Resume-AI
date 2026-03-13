from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/accounts/", include("accounts.urls")),
    path("api/resumes/", include("resumes.urls")),
    path("api/cover-letters/", include("cover_letters.urls")),
    path("api/templates/", include("templates_app.urls")),
    path("api/jobs/", include("jobs.urls")),
    path("api/blogs/", include("blogs.urls")),
    path("api/ai/", include("ai_assistant.urls")),
    path("api/subscriptions/", include("subscriptions.urls")),
    path("api/tools/", include("tools.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)