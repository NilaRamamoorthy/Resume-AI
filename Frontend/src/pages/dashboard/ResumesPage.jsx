import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import ResumeCard from "../../components/dashboard/ResumeCard";
import { getResumes, createResume, deleteResume } from "../../api/resumeApi";

export default function ResumesPage() {
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const fetchResumes = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getResumes();
      setResumes(data);
    } catch (err) {
      setError("Failed to load resumes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleCreateResume = async () => {
    try {
      setCreating(true);
      const newResume = await createResume();
      navigate(`/dashboard/resumes/${newResume.id}/edit`);
    } catch (err) {
      setError("Failed to create resume");
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteResume = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this resume?");
    if (!confirmed) return;

    try {
      await deleteResume(id);
      setResumes((prev) => prev.filter((resume) => resume.id !== id));
    } catch (err) {
      setError("Failed to delete resume");
    }
  };

  return (
    <DashboardLayout title="My Resumes">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Resumes</h2>
          <p className="mt-1 text-gray-500">
            Create, manage, and edit all your resumes in one place.
          </p>
        </div>

        <button
          onClick={handleCreateResume}
          disabled={creating}
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
        >
          {creating ? "Creating..." : "+ Create Resume"}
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
            <div
              key={item}
              className="h-48 animate-pulse rounded-2xl border bg-white"
            />
          ))}
        </div>
      ) : resumes.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed bg-white p-10 text-center">
          <h3 className="text-2xl font-bold text-gray-900">No resumes yet</h3>
          <p className="mt-3 text-gray-500">
            Start by creating your first AI-powered resume.
          </p>

          <button
            onClick={handleCreateResume}
            disabled={creating}
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
          >
            {creating ? "Creating..." : "Create Your First Resume"}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {resumes.map((resume) => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onDelete={handleDeleteResume}
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}