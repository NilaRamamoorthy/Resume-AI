import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import ResumeSectionsNav from "../../components/dashboard/ResumeSectionsNav";
import ResumeEditorForm from "../../components/dashboard/ResumeEditorForm";
import ResumePreview from "../../components/dashboard/ResumePreview";
import ResumeTemplateSelector from "../../components/dashboard/ResumeTemplateSelector";
import {
  getResumeById,
  updateResume,
  downloadResumePdf,
} from "../../api/resumeApi";

export default function ResumeEditorPage() {
  const { id } = useParams();

  const [resume, setResume] = useState(null);
  const [activeSection, setActiveSection] = useState("template");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResume = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getResumeById(id);
        setResume(data);
      } catch {
        setError("Failed to load resume");
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id]);

  const handleSave = async (updatedResume = resume) => {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      const saved = await updateResume(id, updatedResume);
      setResume(saved);
      setMessage("Resume saved successfully");
    } catch {
      setError("Failed to save resume");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 2500);
    }
  };

  const handleTemplateSelect = async (template) => {
    const updatedResume = {
      ...resume,
      template_name: template.name.toLowerCase(),
    };

    setResume(updatedResume);
    await handleSave(updatedResume);
  };

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      setError("");

      const blob = await downloadResumePdf(id);
      const fileURL = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = fileURL;
      link.download = `${(resume?.title || "resume").replace(/\s+/g, "_")}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(fileURL);
    } catch {
      setError("Failed to download PDF");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Resume Editor">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <p className="text-gray-600">Loading resume editor...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error && !resume) {
    return (
      <DashboardLayout title="Resume Editor">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
          {error}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Resume Editor">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {resume?.title || "Untitled Resume"}
          </h2>
          <p className="mt-1 text-gray-500">
            Edit your resume details and preview changes live.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleDownloadPdf}
            disabled={downloading}
            className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-70"
          >
            {downloading ? "Downloading..." : "Download PDF"}
          </button>

          <button
            onClick={() => handleSave()}
            disabled={saving}
            className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
          >
            {saving ? "Saving..." : "Save Resume"}
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && resume && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="space-y-6">
  <ResumeSectionsNav
    activeSection={activeSection}
    setActiveSection={setActiveSection}
  />

  <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
    <div>
      {activeSection === "template" ? (
        <ResumeTemplateSelector
          selectedTemplate={resume?.template_name}
          onSelectTemplate={handleTemplateSelect}
        />
      ) : (
        <ResumeEditorForm
          resume={resume}
          setResume={setResume}
          activeSection={activeSection}
        />
      )}
    </div>

    <div>
      <ResumePreview resume={resume} />
    </div>
  </div>
</div>
    </DashboardLayout>
  );
}