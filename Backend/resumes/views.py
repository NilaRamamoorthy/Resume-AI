from io import BytesIO

from django.http import FileResponse
from rest_framework import generics, permissions
from rest_framework.decorators import api_view, permission_classes

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from .models import Resume
from .serializers import ResumeSerializer


class ResumeListCreateView(generics.ListCreateAPIView):
    serializer_class = ResumeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Resume.objects.filter(user=self.request.user).order_by("-updated_at")

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ResumeDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ResumeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Resume.objects.filter(user=self.request.user)


def get_template_styles(template_name="classic"):
    template_name = (template_name or "classic").lower()

    if template_name == "modern":
        return {
            "accent": colors.HexColor("#2563eb"),
            "name_color": colors.HexColor("#2563eb"),
            "line_color": colors.HexColor("#2563eb"),
        }

    if template_name == "minimal":
        return {
            "accent": colors.HexColor("#6b7280"),
            "name_color": colors.HexColor("#111827"),
            "line_color": colors.HexColor("#d1d5db"),
        }

    if template_name == "professional":
        return {
            "accent": colors.HexColor("#111827"),
            "name_color": colors.HexColor("#111827"),
            "line_color": colors.HexColor("#111827"),
        }

    return {
        "accent": colors.HexColor("#374151"),
        "name_color": colors.HexColor("#111827"),
        "line_color": colors.HexColor("#9ca3af"),
    }


def build_resume_pdf(resume):
    buffer = BytesIO()

    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40,
    )

    data = resume.data or {}
    personal = data.get("personal_info", {})
    summary = data.get("summary", "")
    experience = data.get("experience", [])
    education = data.get("education", [])
    skills = data.get("skills", [])
    projects = data.get("projects", [])
    certifications = data.get("certifications", [])

    theme = get_template_styles(resume.template_name)

    styles = getSampleStyleSheet()

    name_style = ParagraphStyle(
        "NameStyle",
        parent=styles["Heading1"],
        fontName="Helvetica-Bold",
        fontSize=22,
        leading=26,
        textColor=theme["name_color"],
        spaceAfter=8,
    )

    contact_style = ParagraphStyle(
        "ContactStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9.5,
        leading=13,
        textColor=colors.HexColor("#4b5563"),
        spaceAfter=12,
    )

    section_style = ParagraphStyle(
        "SectionStyle",
        parent=styles["Heading2"],
        fontName="Helvetica-Bold",
        fontSize=11,
        leading=14,
        textColor=theme["accent"],
        spaceBefore=10,
        spaceAfter=6,
    )

    body_style = ParagraphStyle(
        "BodyStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#1f2937"),
        spaceAfter=4,
    )

    small_style = ParagraphStyle(
        "SmallStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=9,
        leading=12,
        textColor=colors.HexColor("#6b7280"),
    )

    story = []

    full_name = personal.get("full_name", "") or "Your Name"
    story.append(Paragraph(full_name, name_style))

    contact_parts = [
        personal.get("email", ""),
        personal.get("phone", ""),
        personal.get("location", ""),
        personal.get("linkedin", ""),
        personal.get("github", ""),
    ]
    contact_parts = [part for part in contact_parts if part]

    if contact_parts:
        story.append(Paragraph(" | ".join(contact_parts), contact_style))

    story.append(
        Table(
            [[""]],
            colWidths=[515],
            rowHeights=[2],
            style=TableStyle(
                [
                    ("BACKGROUND", (0, 0), (-1, -1), theme["line_color"]),
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 0),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ]
            ),
        )
    )
    story.append(Spacer(1, 10))

    if summary:
        story.append(Paragraph("Professional Summary", section_style))
        story.append(Paragraph(summary.replace("\n", "<br/>"), body_style))

    if experience:
        story.append(Paragraph("Experience", section_style))
        for item in experience:
            job_title = item.get("job_title", "") or "Job Title"
            company = item.get("company", "") or "Company"
            start_date = item.get("start_date", "")
            end_date = item.get("end_date", "")
            description = item.get("description", "")

            header_text = f"<b>{job_title}</b> - {company}"
            date_text = f"{start_date} - {end_date}".strip(" -")

            story.append(Paragraph(header_text, body_style))
            if date_text:
                story.append(Paragraph(date_text, small_style))
            if description:
                story.append(Paragraph(description.replace("\n", "<br/>"), body_style))
            story.append(Spacer(1, 6))

    if education:
        story.append(Paragraph("Education", section_style))
        for item in education:
            degree = item.get("degree", "") or "Degree"
            institution = item.get("institution", "") or "Institution"
            start_date = item.get("start_date", "")
            end_date = item.get("end_date", "")
            date_text = f"{start_date} - {end_date}".strip(" -")

            story.append(Paragraph(f"<b>{degree}</b>", body_style))
            story.append(Paragraph(institution, body_style))
            if date_text:
                story.append(Paragraph(date_text, small_style))
            story.append(Spacer(1, 6))

    if skills:
        story.append(Paragraph("Skills", section_style))
        story.append(Paragraph(", ".join(skills), body_style))

    if projects:
        story.append(Paragraph("Projects", section_style))
        for item in projects:
            name = item.get("name", "") or "Project Name"
            tech_stack = item.get("tech_stack", "")
            description = item.get("description", "")

            story.append(Paragraph(f"<b>{name}</b>", body_style))
            if tech_stack:
                story.append(Paragraph(tech_stack, small_style))
            if description:
                story.append(Paragraph(description.replace("\n", "<br/>"), body_style))
            story.append(Spacer(1, 6))

    if certifications:
        story.append(Paragraph("Certifications", section_style))
        for cert in certifications:
            story.append(Paragraph(f"- {cert}", body_style))

    doc.build(story)
    buffer.seek(0)
    return buffer


@api_view(["GET"])
@permission_classes([permissions.IsAuthenticated])
def download_resume_pdf(request, pk):
    try:
        resume = Resume.objects.get(pk=pk, user=request.user)
    except Resume.DoesNotExist:
        from django.http import Http404
        raise Http404("Resume not found")

    pdf_buffer = build_resume_pdf(resume)

    safe_title = (resume.title or "resume").replace(" ", "_").lower()
    filename = f"{safe_title}.pdf"

    return FileResponse(pdf_buffer, as_attachment=True, filename=filename)