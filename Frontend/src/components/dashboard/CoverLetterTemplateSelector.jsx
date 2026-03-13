import { useEffect, useState } from "react";
import { getTemplates } from "../../api/templateApi";
import TemplateCard from "./TemplateCard";

export default function CoverLetterTemplateSelector({
  selectedTemplate,
  onSelectTemplate,
}) {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getTemplates({ type: "cover_letter" });
        setTemplates(data);
      } catch {
        setError("Failed to load cover letter templates");
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-gray-900">Choose Template</h3>
        <p className="text-gray-500">Loading templates...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">Choose Template</h3>
        <p className="mt-1 text-sm text-gray-500">
          Select a cover letter template style.
        </p>
      </div>

      {templates.length === 0 ? (
        <p className="text-gray-500">No cover letter templates found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              selected={
                selectedTemplate?.toLowerCase() ===
                template.name?.toLowerCase().replace(/\s+/g, "-")
              }
              onSelect={onSelectTemplate}
            />
          ))}
        </div>
      )}
    </div>
  );
}