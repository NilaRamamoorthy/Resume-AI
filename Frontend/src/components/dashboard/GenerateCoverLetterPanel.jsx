import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getResumes } from "../../api/resumeApi";
import { generateCoverLetterFromResumeAndJob } from "../../api/aiApi";
import { createCoverLetter } from "../../api/coverLetterApi";

export default function GenerateCoverLetterPanel({ job, onClose }) {
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [generated, setGenerated] = useState(null);
  const [loadingResumes, setLoadingResumes] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        setLoadingResumes(true);
        const data = await getResumes();
        setResumes(data);
        if (data.length > 0) {
          setSelectedResumeId(String(data[0].id));
        }
      } catch {
        setError("Failed to load resumes.");
      } finally {
        setLoadingResumes(false);
      }
    };

    fetchResumes();
  }, []);

  const handleGenerate = async () => {
    if (!selectedResumeId) {
      setError("Please select a resume.");
      return;
    }

    try {
      setGenerating(true);
      setError("");
      const data = await generateCoverLetterFromResumeAndJob(
        Number(selectedResumeId),
        job.id
      );
      setGenerated(data);
    } catch {
      setError("Failed to generate cover letter.");
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generated) return;

    try {
      setSaving(true);
      setError("");

      const saved = await createCoverLetter(generated);
      navigate(`/dashboard/cover-letters/${saved.id}/edit`);
    } catch {
      setError("Failed to save cover letter.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Generate Cover Letter
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Create a tailored cover letter for {job.title} at {job.company}.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 hover:bg-slate-50"
        >
          Close
        </button>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Select Resume
          </label>
          <select
            value={selectedResumeId}
            onChange={(e) => setSelectedResumeId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
            disabled={loadingResumes}
          >
            <option value="">Select a resume</option>
            {resumes.map((resume) => (
              <option key={resume.id} value={resume.id}>
                {resume.title}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={handleGenerate}
          disabled={generating || loadingResumes}
          className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
        >
          {generating ? "Generating..." : "Generate Cover Letter"}
        </button>
      </div>

      {generated && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h4 className="text-sm font-semibold text-slate-900">Preview</h4>

          <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
            <p>
              <strong>{generated.data.full_name}</strong>
            </p>
            {generated.data.email && <p>{generated.data.email}</p>}
            {generated.data.phone && <p>{generated.data.phone}</p>}
            {generated.data.location && <p>{generated.data.location}</p>}
            <p className="pt-2">
              Dear {generated.data.hiring_manager},
            </p>

            {generated.data.letter_body
              ?.split("\n")
              .filter(Boolean)
              .map((para, index) => (
                <p key={index}>{para}</p>
              ))}

            <p className="pt-2">{generated.data.closing_text}</p>
            <p>
              <strong>{generated.data.signature_name}</strong>
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-70"
            >
              {saving ? "Saving..." : "Save as Cover Letter"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}