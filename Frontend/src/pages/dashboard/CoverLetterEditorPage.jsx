import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import CoverLetterEditorForm from "../../components/dashboard/CoverLetterEditorForm";
import CoverLetterPreview from "../../components/dashboard/CoverLetterPreview";
import CoverLetterTemplateSelector from "../../components/dashboard/CoverLetterTemplateSelector";
import CoverLetterSectionsNav from "../../components/dashboard/CoverLetterSectionsNav";
import {
  getCoverLetterById,
  updateCoverLetter,
  downloadCoverLetterPdf,
} from "../../api/coverLetterApi";

export default function CoverLetterEditorPage() {
  const { id } = useParams();

  const [letter, setLetter] = useState(null);
  const [activeSection, setActiveSection] = useState("template");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLetter = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getCoverLetterById(id);
        setLetter(data);
      } catch {
        setError("Failed to load cover letter");
      } finally {
        setLoading(false);
      }
    };

    fetchLetter();
  }, [id]);

  const handleSave = async (updatedLetter = letter) => {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      const saved = await updateCoverLetter(id, updatedLetter);
      setLetter(saved);
      setMessage("Cover letter saved successfully");
    } catch {
      setError("Failed to save cover letter");
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(""), 2500);
    }
  };

  const handleTemplateSelect = async (template) => {
    const updatedLetter = {
      ...letter,
      template_name: template.name.toLowerCase().replace(/\s+/g, "-"),
    };

    setLetter(updatedLetter);
    await handleSave(updatedLetter);
  };

  const handleDownloadPdf = async () => {
    try {
      setDownloading(true);
      setError("");

      const blob = await downloadCoverLetterPdf(id);
      const fileURL = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = fileURL;
      link.download = `${(letter?.title || "cover_letter").replace(/\s+/g, "_")}.pdf`;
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
      <DashboardLayout title="Cover Letter Editor">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <p className="text-gray-600">Loading cover letter editor...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error && !letter) {
    return (
      <DashboardLayout title="Cover Letter Editor">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
          {error}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Cover Letter Editor">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {letter?.title || "Untitled Cover Letter"}
          </h2>
          <p className="mt-1 text-gray-500">
            Edit your cover letter and preview changes live.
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
            {saving ? "Saving..." : "Save Cover Letter"}
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && letter && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <CoverLetterSectionsNav
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />

       {activeSection === "template" && (
  <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
    <CoverLetterTemplateSelector
      selectedTemplate={letter?.template_name}
      onSelectTemplate={handleTemplateSelect}
    />

    <CoverLetterPreview letter={letter} />
  </div>
)}

{activeSection === "editor" && (
  <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
    <CoverLetterEditorForm
      letter={letter}
      setLetter={setLetter}
    />

    <CoverLetterPreview letter={letter} />
  </div>
)}

{activeSection === "preview" && (
  <div className="mx-auto max-w-3xl">
    <CoverLetterPreview letter={letter} />
  </div>
)}
      </div>
    </DashboardLayout>
  );
}