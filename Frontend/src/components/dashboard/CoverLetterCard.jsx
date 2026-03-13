import { Link } from "react-router-dom";

export default function CoverLetterCard({ letter, onDelete }) {
  const formattedDate = new Date(letter.updated_at).toLocaleDateString();

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">
            {letter.title || "Untitled Cover Letter"}
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Template: {letter.template_name || "formal-letter"}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Last updated: {formattedDate}
          </p>
        </div>

        <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Letter
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to={`/dashboard/cover-letters/${letter.id}/edit`}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(letter.id)}
          className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}