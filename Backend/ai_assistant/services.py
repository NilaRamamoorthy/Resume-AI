import random


def generate_resume_summary(target_role, experience_years, skills, strengths):
    templates = [
        f"""Results-driven {target_role} with {experience_years} of experience building modern applications. 
Skilled in {skills}. Known for {strengths}. Passionate about delivering efficient, scalable solutions and continuously improving development workflows.""",

        f"""{target_role} with {experience_years} specializing in {skills}. 
Recognized for strong abilities in {strengths}. Adept at building reliable systems and collaborating with teams to deliver high-quality software products.""",

        f"""Motivated {target_role} bringing {experience_years} of hands-on experience in software development. 
Proficient in {skills} and known for {strengths}. Committed to building scalable applications and improving system performance.""",
    ]

    return random.choice(templates)




def improve_bullet_point(text):
    templates = [
        f"Developed and improved {text.lower()}, ensuring scalable and maintainable implementation.",
        f"Implemented {text.lower()} while improving performance, reliability, and maintainability of the system.",
        f"Collaborated with team members to enhance {text.lower()}, contributing to efficient development and deployment workflows.",
        f"Designed and optimized {text.lower()} to support scalable backend functionality and improve application stability.",
    ]

    return random.choice(templates)




def generate_assistant_reply(question):
    q = question.lower()

    if "resume" in q and "improve" in q:
        responses = [
            "To improve your resume, focus on measurable achievements, strong action verbs, and keywords relevant to your target role. Keep your summary concise and tailor each application to the job description.",
            "A stronger resume usually includes a clear summary, achievement-focused bullet points, relevant technical skills, and projects that match the role you want. Try replacing vague lines with impact-oriented statements.",
        ]
        return random.choice(responses)

    if "ats" in q:
        responses = [
            "To make your resume ATS-friendly, use standard headings like Summary, Experience, Education, and Skills. Avoid complex tables or decorative layouts, and include keywords naturally from the job description.",
            "An ATS-friendly resume should use simple formatting, relevant keywords, and clear section names. Focus on matching your skills and experience to the language used in the job posting.",
        ]
        return random.choice(responses)

    if "interview" in q:
        responses = [
            "A good interview preparation plan includes reviewing the job description, preparing examples from your projects, practicing common technical and behavioral questions, and researching the company.",
            "For interview preparation, focus on role-specific questions, project explanations, strengths, weaknesses, and why you are interested in the position. Practice answering clearly and confidently.",
        ]
        return random.choice(responses)

    if "skills" in q:
        responses = [
            "The best skills to add depend on your target role. For Python full stack roles, strong options include Python, Django, REST APIs, React, JavaScript, PostgreSQL, Git, and deployment basics.",
            "When choosing resume skills, prioritize technical skills used in the target job description and back them up with projects or experience whenever possible.",
        ]
        return random.choice(responses)

    return (
        "A strong next step is to tailor your resume to your target role, highlight measurable achievements, and keep your content clear and professional. If you want, you can ask about resume writing, ATS tips, interview prep, job applications, or technical skills."
    )


def generate_cover_letter_from_resume_and_job(resume, job):
    resume_data = resume.data or {}

    personal = resume_data.get("personal_info", {})
    summary = resume_data.get("summary", "")
    skills = resume_data.get("skills", [])
    experience = resume_data.get("experience", [])

    full_name = personal.get("full_name", "") or "Candidate"
    job_title = job.title
    company_name = job.company

    top_experience = ""
    if experience:
        first_exp = experience[0]
        role = first_exp.get("job_title", "")
        company = first_exp.get("company", "")
        if role and company:
            top_experience = f"{role} at {company}"

    skills_text = ", ".join(skills[:5]) if skills else "relevant technical and professional skills"

    body = f"""I am excited to apply for the {job_title} position at {company_name}. With experience in {skills_text}, I am confident in my ability to contribute effectively to your team.

{f'My background includes working as {top_experience}. ' if top_experience else ''}{summary if summary else 'I have built practical experience through projects and hands-on work that align well with this opportunity.'}

I am particularly interested in this opportunity because it matches my skills and career goals. I would welcome the chance to contribute my abilities and continue growing while supporting {company_name}'s objectives.

Thank you for your time and consideration. I look forward to the opportunity to discuss how I can add value to your team."""
    
    return {
        "title": f"{job_title} Cover Letter",
        "template_name": "formal-letter",
        "data": {
            "full_name": full_name,
            "email": personal.get("email", ""),
            "phone": personal.get("phone", ""),
            "location": personal.get("location", ""),
            "linkedin": personal.get("linkedin", ""),
            "hiring_manager": "Hiring Manager",
            "company_name": company_name,
            "company_address": job.location or "",
            "job_title": job_title,
            "letter_body": body,
            "closing_text": "Sincerely,",
            "signature_name": full_name,
        },
    }