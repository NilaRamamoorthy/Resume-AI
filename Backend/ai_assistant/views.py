from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from resumes.models import Resume
from jobs.models import Job
from cover_letters.models import CoverLetter
from .serializers import CoverLetterGenerationSerializer
from .services import generate_cover_letter_from_resume_and_job
from .serializers import (
    SummaryGenerationSerializer,
    BulletImproverSerializer,
    AssistantQuestionSerializer,
)
from .services import (
    generate_resume_summary,
    improve_bullet_point,
    generate_assistant_reply,
)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def generate_summary_view(request):
    serializer = SummaryGenerationSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    data = serializer.validated_data

    try:
        summary = generate_resume_summary(
            target_role=data["target_role"],
            experience_years=data["experience_years"],
            skills=data["skills"],
            strengths=data["strengths"],
        )

        return Response({"summary": summary}, status=status.HTTP_200_OK)

    except Exception as e:
        return Response(
            {"error": f"Failed to generate summary: {str(e)}"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )
    
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def improve_bullet_view(request):
    serializer = BulletImproverSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    text = serializer.validated_data["text"]

    improved = improve_bullet_point(text)

    return Response({"result": improved})

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def assistant_reply_view(request):
    serializer = AssistantQuestionSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    question = serializer.validated_data["question"]

    try:
        answer = generate_assistant_reply(question)
        return Response({"answer": answer}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response(
            {"error": f"Failed to generate reply: {str(e)}"},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )
    
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def generate_cover_letter_view(request):
    serializer = CoverLetterGenerationSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    resume_id = serializer.validated_data["resume_id"]
    job_id = serializer.validated_data["job_id"]

    try:
        resume = Resume.objects.get(id=resume_id, user=request.user)
    except Resume.DoesNotExist:
        return Response({"error": "Resume not found."}, status=status.HTTP_404_NOT_FOUND)

    try:
        job = Job.objects.get(id=job_id)
    except Job.DoesNotExist:
        return Response({"error": "Job not found."}, status=status.HTTP_404_NOT_FOUND)

    generated = generate_cover_letter_from_resume_and_job(resume, job)

    return Response(generated, status=status.HTTP_200_OK)