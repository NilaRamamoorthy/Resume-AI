function getLetterClasses(templateName = "formal-letter") {
  const name = templateName.toLowerCase();

  if (name === "modern-letter") {
    return {
      heading: "text-blue-700",
      line: "border-blue-600",
    };
  }

  if (name === "professional-letter") {
    return {
      heading: "text-gray-900",
      line: "border-gray-900",
    };
  }

  return {
    heading: "text-gray-900",
    line: "border-gray-400",
  };
}

export default function CoverLetterPreview({ letter }) {
  const data = letter?.data || {};
  const styles = getLetterClasses(letter?.template_name);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-gray-900">Live Preview</h3>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {letter?.template_name || "formal-letter"}
        </span>
      </div>

      <div className={`mx-auto min-h-[900px] w-full max-w-[850px] border bg-white p-8 ${styles.line}`}>
        <div className="mb-8 border-b pb-4">
          <h1 className={`text-3xl font-bold ${styles.heading}`}>
            {data.full_name || "Your Name"}
          </h1>
          <div className="mt-2 space-y-1 text-sm text-gray-600">
            {data.email && <p>{data.email}</p>}
            {data.phone && <p>{data.phone}</p>}
            {data.location && <p>{data.location}</p>}
            {data.linkedin && <p>{data.linkedin}</p>}
          </div>
        </div>

        <div className="space-y-4 text-sm leading-7 text-gray-800">
          <div>
            <p>{data.hiring_manager || "Hiring Manager"}</p>
            <p>{data.company_name || "Company Name"}</p>
            {data.company_address && (
              <p className="whitespace-pre-line">{data.company_address}</p>
            )}
          </div>

          <div>
            <p>
              Dear {data.hiring_manager || "Hiring Manager"},
            </p>
          </div>

          {data.job_title && (
            <p>
              I am writing to express my interest in the{" "}
              <span className="font-semibold">{data.job_title}</span> position.
            </p>
          )}

          {data.letter_body ? (
            data.letter_body
              .split("\n")
              .filter(Boolean)
              .map((para, index) => (
                <p key={index}>{para}</p>
              ))
          ) : (
            <p>
              Write your cover letter here. Explain why you are a strong fit for
              the role, highlight relevant experience, and show enthusiasm for
              the opportunity.
            </p>
          )}

          <div className="pt-4">
            <p>{data.closing_text || "Sincerely,"}</p>
            <p className="mt-6 font-semibold">
              {data.signature_name || data.full_name || "Your Name"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}