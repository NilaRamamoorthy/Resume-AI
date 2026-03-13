import { useState } from "react";
import { improveBullet } from "../../api/aiApi";

export default function AIBulletImprover({ currentText, onUse }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleImprove = async () => {
    if (!currentText) {
      setError("Enter text first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult("");

    try {
      const data = await improveBullet(currentText);
      setResult(data.result);
    } catch {
      setError("Failed to improve text.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
      <button
        onClick={handleImprove}
        className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        {loading ? "Improving..." : "Improve with AI"}
      </button>

      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}

      {result && (
        <div className="mt-4 rounded-lg border bg-white p-3">
          <p className="text-sm text-slate-700">{result}</p>

          <button
            onClick={() => onUse(result)}
            className="mt-3 rounded-full bg-green-600 px-4 py-2 text-sm text-white"
          >
            Use this
          </button>
        </div>
      )}
    </div>
  );
}