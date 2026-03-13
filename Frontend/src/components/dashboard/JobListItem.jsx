function getPostedDays(dateString) {
  if (!dateString) return "";
  const posted = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - posted);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return `${diffDays}d`;
}

export default function JobListItem({ job, selected, onClick }) {
  return (
    <button
      onClick={() => onClick(job)}
      className={`flex w-full items-start gap-4 border-b px-4 py-4 text-left transition ${
        selected ? "bg-slate-100" : "bg-white hover:bg-slate-50"
      }`}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border bg-gray-100 text-xl">
        💼
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-600">{job.company}</p>
        <h3 className="line-clamp-1 text-sm font-bold text-gray-900">
          {job.title}
        </h3>
        <p className="text-xs text-blue-600">{job.job_type || "General"}</p>
        <p className="mt-1 text-xs text-gray-500">
          {job.location} / {job.job_type}
        </p>
      </div>

      <div className="shrink-0 text-xs text-gray-500">
        {getPostedDays(job.posted_at)}
      </div>
    </button>
  );
}