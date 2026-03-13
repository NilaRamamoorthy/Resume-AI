function getTemplateClasses(templateName = "classic") {
  const name = templateName.toLowerCase();

  if (name === "modern") {
    return {
      wrapper: "border-l-[10px] border-blue-600 bg-white",
      name: "text-4xl font-bold text-blue-700",
      sectionTitle:
        "text-base font-bold uppercase tracking-[0.18em] text-blue-700 border-b border-blue-200 pb-1",
      chip: "rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700 border border-blue-100",
      header: "border-b border-blue-200 pb-4",
    };
  }

  if (name === "minimal") {
    return {
      wrapper: "border border-slate-200 bg-white",
      name: "text-3xl font-light tracking-wide text-slate-900",
      sectionTitle:
        "text-xs font-semibold uppercase tracking-[0.28em] text-slate-600 border-b border-slate-200 pb-2",
      chip: "rounded-md bg-slate-100 px-3 py-1 text-sm text-slate-700",
      header: "border-b border-slate-200 pb-5",
    };
  }

  if (name === "professional") {
    return {
      wrapper: "border-t-[12px] border-gray-900 bg-white",
      name: "text-3xl font-extrabold text-gray-900",
      sectionTitle:
        "text-base font-bold uppercase tracking-wide text-gray-900 border-b-2 border-gray-900 pb-1",
      chip: "rounded-lg bg-gray-200 px-3 py-1 text-sm text-gray-800",
      header: "border-b border-gray-300 pb-4",
    };
  }

  if (name === "creative") {
    return {
      wrapper:
        "border border-pink-200 bg-gradient-to-br from-white via-pink-50/30 to-orange-50/40",
      name: "text-4xl font-bold bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent",
      sectionTitle:
        "text-base font-bold uppercase tracking-wide text-pink-700 border-b border-pink-200 pb-1",
      chip: "rounded-full bg-pink-100 px-3 py-1 text-sm text-pink-700",
      header: "border-b border-pink-200 pb-4",
    };
  }

  if (name === "executive") {
    return {
      wrapper: "border border-indigo-200 bg-white shadow-inner",
      name: "text-3xl font-bold text-indigo-900",
      sectionTitle:
        "text-base font-bold uppercase tracking-[0.15em] text-indigo-900 border-b border-indigo-300 pb-1",
      chip: "rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700 border border-indigo-200",
      header: "border-b border-indigo-300 pb-4",
    };
  }

  return {
    wrapper: "border border-gray-200 bg-white",
    name: "text-3xl font-bold text-gray-900",
    sectionTitle:
      "text-base font-bold uppercase tracking-wide text-gray-900 border-b border-gray-200 pb-1",
    chip: "rounded-lg bg-gray-100 px-3 py-1 text-sm text-gray-700",
    header: "border-b border-gray-200 pb-4",
  };
}
export default function ResumePreview({ resume }) {
  const data = resume?.data || {};
  const personal = data.personal_info || {};
  const summary = data.summary || "";
  const experience = data.experience || [];
  const education = data.education || [];
  const skills = data.skills || [];
  const projects = data.projects || [];
  const certifications = data.certifications || [];

  const styles = getTemplateClasses(resume?.template_name);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-gray-900">Live Preview</h3>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {resume?.template_name || "classic"}
        </span>
      </div>

      <div
        className={`mx-auto min-h-[900px] w-full max-w-[700px] bg-white p-8 text-sm text-gray-800 ${styles.wrapper}`}
      >
        <div className={styles.header}>
          <h1 className={styles.name}>{personal.full_name || "Your Name"}</h1>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
            {personal.email && <span>{personal.email}</span>}
            {personal.phone && <span>{personal.phone}</span>}
            {personal.location && <span>{personal.location}</span>}
            {personal.linkedin && <span>{personal.linkedin}</span>}
            {personal.github && <span>{personal.github}</span>}
          </div>
        </div>

        {summary && (
          <section className="mt-6">
            <h2 className={styles.sectionTitle}>Professional Summary</h2>
            <p className="mt-3 leading-6 text-gray-700">{summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="mt-6">
            <h2 className={styles.sectionTitle}>Experience</h2>
            <div className="mt-3 space-y-4">
              {experience.map((item, index) => (
                <div key={index}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">
                        {item.job_title || "Job Title"}
                      </h3>
                      <p className="text-gray-600">
                        {item.company || "Company"}
                      </p>
                    </div>
                    <p className="text-gray-500">
                      {item.start_date || ""} {item.end_date ? `- ${item.end_date}` : ""}
                    </p>
                  </div>
                  {item.description && (
                    <p className="mt-2 whitespace-pre-line text-gray-700">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="mt-6">
            <h2 className={styles.sectionTitle}>Education</h2>
            <div className="mt-3 space-y-4">
              {education.map((item, index) => (
                <div key={index}>
                  <h3 className="font-semibold">{item.degree || "Degree"}</h3>
                  <p className="text-gray-600">
                    {item.institution || "Institution"}
                  </p>
                  <p className="text-gray-500">
                    {item.start_date || ""} {item.end_date ? `- ${item.end_date}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section className="mt-6">
            <h2 className={styles.sectionTitle}>Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className={styles.chip}>
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="mt-6">
            <h2 className={styles.sectionTitle}>Projects</h2>
            <div className="mt-3 space-y-4">
              {projects.map((item, index) => (
                <div key={index}>
                  <h3 className="font-semibold">
                    {item.name || "Project Name"}
                  </h3>
                  {item.tech_stack && (
                    <p className="text-gray-600">{item.tech_stack}</p>
                  )}
                  {item.description && (
                    <p className="mt-1 text-gray-700">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section className="mt-6">
            <h2 className={styles.sectionTitle}>Certifications</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700">
              {certifications.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}