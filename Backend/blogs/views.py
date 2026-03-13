from rest_framework import generics, permissions
from .models import Blog
from .serializers import BlogSerializer


class BlogListView(generics.ListAPIView):
    serializer_class = BlogSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = Blog.objects.all().order_by("-published_at")
        search = self.request.query_params.get("search")

        if search:
            qs = qs.filter(title__icontains=search)

        return qs


class BlogDetailView(generics.RetrieveAPIView):
    queryset = Blog.objects.all()
    serializer_class = BlogSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = "slug"