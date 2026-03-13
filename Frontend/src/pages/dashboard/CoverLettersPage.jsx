import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import CoverLetterCard from "../../components/dashboard/CoverLetterCard";
import {
  getCoverLetters,
  createCoverLetter,
  deleteCoverLetter,
} from "../../api/coverLetterApi";

export default function CoverLettersPage() {
  const navigate = useNavigate();

  const [letters, setLetters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const fetchLetters = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getCoverLetters();
      setLetters(data);
    } catch {
      setError("Failed to load cover letters");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLetters();
  }, []);

  const handleCreate = async () => {
    try {
      setCreating(true);
      const newLetter = await createCoverLetter();
      navigate(`/dashboard/cover-letters/${newLetter.id}/edit`);
    } catch {
      setError("Failed to create cover letter");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this cover letter?");
    if (!confirmed) return;

    try {
      await deleteCoverLetter(id);
      setLetters((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError("Failed to delete cover letter");
    }
  };

  return (
    <DashboardLayout title="Cover Letters">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Cover Letters</h2>
          <p className="mt-1 text-gray-500">
            Create, manage, and customize your cover letters.
          </p>
        </div>

        <button
          onClick={handleCreate}
          disabled={creating}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
        >
          {creating ? "Creating..." : "+ Create Cover Letter"}
        </button>
      </div>

      {error && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-48 animate-pulse rounded-2xl border bg-white" />
          ))}
        </div>
      ) : letters.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed bg-white p-10 text-center">
          <h3 className="text-2xl font-bold text-gray-900">No cover letters yet</h3>
          <p className="mt-3 text-gray-500">
            Start by creating your first professional cover letter.
          </p>

          <button
            onClick={handleCreate}
            disabled={creating}
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
          >
            {creating ? "Creating..." : "Create Your First Cover Letter"}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {letters.map((letter) => (
            <CoverLetterCard
              key={letter.id}
              letter={letter}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}