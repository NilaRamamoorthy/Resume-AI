from django.contrib import admin
from .models import Blog


@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ("title", "author", "published_at")
    prepopulated_fields = {"slug": ("title",)}
    search_fields = ("title", "content", "author")
    list_filter = ("author", "published_at")
    ordering = ("-published_at",)