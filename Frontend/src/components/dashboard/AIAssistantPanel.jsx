import { useState } from "react";
import { askAssistant } from "../../api/aiApi";

const prompts = [
  "How can I improve my Python developer resume?",
  "What skills should I add for a Django backend role?",
  "Give me 5 interview tips for freshers.",
  "How do I make my resume ATS friendly?",
];

export default function AIAssistantPanel() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async () => {
    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const data = await askAssistant(question.trim());
      setAnswer(data.answer);
    } catch (err) {
      setError("Failed to get AI response.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 rounded-t-3xl bg-gradient-to-r from-sky-100 to-blue-100 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-sky-700">AI Assistance</p>
          <p className="mt-1 text-sm text-slate-600">
            Ask questions about resumes, jobs, ATS, interviews, and career growth.
          </p>
        </div>

        <button className="rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm">
          AI Assistance
        </button>
      </div>

      <div className="p-5">
        <label className="mb-3 block text-sm font-medium text-slate-700">
          What is your question or post?
        </label>

        <textarea
          rows="4"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask for resume improvements, job search help, interview tips, or ATS suggestions..."
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-400 focus:bg-white"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setQuestion(prompt)}
              className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-200"
            >
              {prompt}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleAsk}
            disabled={loading}
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
          >
            {loading ? "Thinking..." : "Ask Question"}
          </button>
        </div>

        {answer && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h4 className="text-sm font-semibold text-slate-900">AI Response</h4>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-700">
              {answer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}