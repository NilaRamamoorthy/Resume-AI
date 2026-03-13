from django.db.models import Q
from rest_framework import generics, permissions
from .models import Job, JobApplication
from .serializers import JobSerializer, JobApplicationSerializer


class JobListView(generics.ListAPIView):
    serializer_class = JobSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = Job.objects.all().order_by("-posted_at")
        search = self.request.query_params.get("search")
        location = self.request.query_params.get("location")

        if search:
            qs = qs.filter(
                Q(title__icontains=search)
                | Q(company__icontains=search)
                | Q(description__icontains=search)
                | Q(job_type__icontains=search)
            )

        if location:
            qs = qs.filter(location__icontains=location)

        return qs


class JobDetailView(generics.RetrieveAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    permission_classes = [permissions.AllowAny]


class JobApplicationCreateView(generics.CreateAPIView):
    serializer_class = JobApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        job_id = self.kwargs["pk"]
        job = generics.get_object_or_404(Job, pk=job_id)
        serializer.save(user=self.request.user, job=job)