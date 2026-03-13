from io import BytesIO

from django.http import FileResponse
from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

from .models import CoverLetter
from .serializers import CoverLetterSerializer


class CoverLetterListCreateView(generics.ListCreateAPIView):
    serializer_class = CoverLetterSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CoverLetter.objects.filter(user=self.request.user).order_by("-updated_at")

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CoverLetterDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = CoverLetterSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CoverLetter.objects.filter(user=self.request.user)


def get_letter_theme(template_name="formal-letter"):
    template_name = (template_name or "formal-letter").lower()

    if template_name == "modern-letter":
        return {
            "accent": colors.HexColor("#2563eb"),
            "heading": colors.HexColor("#1d4ed8"),
        }

    if template_name == "professional-letter":
        return {
            "accent": colors.HexColor("#111827"),
            "heading": colors.HexColor("#111827"),
        }

    return {
        "accent": colors.HexColor("#374151"),
        "heading": colors.HexColor("#111827"),
    }


def build_cover_letter_pdf(letter):
    buffer = BytesIO()

    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=50,
        leftMargin=50,
        topMargin=50,
        bottomMargin=50,
    )

    data = letter.data or {}

    full_name = data.get("full_name", "")
    email = data.get("email", "")
    phone = data.get("phone", "")
    location = data.get("location", "")
    linkedin = data.get("linkedin", "")

    hiring_manager = data.get("hiring_manager", "")
    company_name = data.get("company_name", "")
    company_address = data.get("company_address", "")
    job_title = data.get("job_title", "")
    letter_body = data.get("letter_body", "")
    closing_text = data.get("closing_text", "Sincerely,")
    signature_name = data.get("signature_name", full_name)

    theme = get_letter_theme(letter.template_name)
    styles = getSampleStyleSheet()

    header_style = ParagraphStyle(
        "HeaderStyle",
        parent=styles["Heading1"],
        fontName="Helvetica-Bold",
        fontSize=18,
        leading=22,
        textColor=theme["heading"],
        spaceAfter=6,
    )

    small_style = ParagraphStyle(
        "SmallStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#4b5563"),
        spaceAfter=2,
    )

    body_style = ParagraphStyle(
        "BodyStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=11,
        leading=18,
        textColor=colors.HexColor("#1f2937"),
        spaceAfter=8,
    )

    story = []

    if full_name:
        story.append(Paragraph(full_name, header_style))
    if email:
        story.append(Paragraph(email, small_style))
    if phone:
        story.append(Paragraph(phone, small_style))
    if location:
        story.append(Paragraph(location, small_style))
    if linkedin:
        story.append(Paragraph(linkedin, small_style))

    story.append(Spacer(1, 18))

    if hiring_manager:
        story.append(Paragraph(hiring_manager, body_style))
    if company_name:
        story.append(Paragraph(company_name, body_style))
    if company_address:
        story.append(Paragraph(company_address.replace("\n", "<br/>"), body_style))

    story.append(Spacer(1, 18))

    greeting = f"Dear {hiring_manager}," if hiring_manager else "Dear Hiring Manager,"
    story.append(Paragraph(greeting, body_style))
    story.append(Spacer(1, 8))

    if job_title:
        story.append(
            Paragraph(
                f"I am writing to express my interest in the <b>{job_title}</b> position.",
                body_style,
            )
        )
        story.append(Spacer(1, 8))

    if letter_body:
        for para in letter_body.split("\n"):
            if para.strip():
                story.append(Paragraph(para.strip(), body_style))

    story.append(Spacer(1, 18))
    story.append(Paragraph(closing_text, body_style))
    story.append(Spacer(1, 16))

    if signature_name:
        story.append(Paragraph(f"<b>{signature_name}</b>", body_style))

    doc.build(story)
    buffer.seek(0)
    return buffer


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def download_cover_letter_pdf(request, pk):
    try:
        letter = CoverLetter.objects.get(pk=pk, user=request.user)
    except CoverLetter.DoesNotExist:
        from django.http import Http404
        raise Http404("Cover letter not found")

    pdf_buffer = build_cover_letter_pdf(letter)
    safe_title = (letter.title or "cover_letter").replace(" ", "_").lower()
    filename = f"{safe_title}.pdf"

    return FileResponse(pdf_buffer, as_attachment=True, filename=filename)