import { useState } from "react";
import { generateSummary } from "../../api/aiApi";

export default function AISummaryGenerator({ onUseSummary }) {
  const [form, setForm] = useState({
    target_role: "",
    experience_years: "",
    skills: "",
    strengths: "",
  });

  const [loading, setLoading] = useState(false);
  const [generatedSummary, setGeneratedSummary] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setGeneratedSummary("");

    try {
      const data = await generateSummary(form);
      setGeneratedSummary(data.summary);
    } catch (err) {
      setError(
        err?.response?.data?.error || "Failed to generate summary."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
      <div className="mb-4">
        <h4 className="text-lg font-bold text-slate-900">Generate Summary with AI</h4>
        <p className="mt-1 text-sm text-slate-600">
          Enter a few details and generate a professional resume summary.
        </p>
      </div>

      <form onSubmit={handleGenerate} className="space-y-4">
        <input
          type="text"
          name="target_role"
          value={form.target_role}
          onChange={handleChange}
          placeholder="Target role (e.g. Python Full Stack Developer)"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
          required
        />

        <input
          type="text"
          name="experience_years"
          value={form.experience_years}
          onChange={handleChange}
          placeholder="Years of experience (e.g. 2 years / Fresher)"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
          required
        />

        <textarea
          name="skills"
          value={form.skills}
          onChange={handleChange}
          placeholder="Key skills (e.g. Django, React, REST APIs, PostgreSQL)"
          rows="3"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
          required
        />

        <textarea
          name="strengths"
          value={form.strengths}
          onChange={handleChange}
          placeholder="Strengths / highlights (e.g. built projects, solved bugs, responsive UI, backend integration)"
          rows="4"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
          required
        />

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
        >
          {loading ? "Generating..." : "Generate Summary"}
        </button>
      </form>

      {generatedSummary && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
          <h5 className="text-sm font-semibold text-slate-900">Generated Summary</h5>
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
            {generatedSummary}
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={() => onUseSummary(generatedSummary)}
              className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              Use this Summary
            </button>
          </div>
        </div>
      )}
    </div>
  );
}