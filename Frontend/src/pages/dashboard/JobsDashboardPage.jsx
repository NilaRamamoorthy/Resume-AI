import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getJobs } from "../../api/jobApi";
import JobListItem from "../../components/dashboard/JobListItem";
import GenerateCoverLetterPanel from "../../components/dashboard/GenerateCoverLetterPanel";

export default function JobsDashboardPage() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedJob, setSelectedJob] = useState(null);

  const [searchInput, setSearchInput] = useState("");
  const [locationInput, setLocationInput] = useState("");

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showGeneratePanel, setShowGeneratePanel] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getJobs({ search, location });
        setJobs(data);
        setSelectedJob(data.length > 0 ? data[0] : null);
        setVisibleCount(6);
        setShowGeneratePanel(false);
      } catch {
        setError("Failed to load jobs");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [search, location]);

  const visibleJobs = useMemo(() => {
    return jobs.slice(0, visibleCount);
  }, [jobs, visibleCount]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput.trim());
    setLocation(locationInput.trim());
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const handleSelectJob = (job) => {
    setSelectedJob(job);
    setShowGeneratePanel(false);
  };

  return (
    <DashboardLayout title="Job Alert">
      <form
        onSubmit={handleSearch}
        className="mb-4 flex flex-col gap-4 xl:flex-row"
      >
        <input
          type="text"
          placeholder="Job, Titles, Keywords or company"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="h-12 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base outline-none"
        />

        <input
          type="text"
          placeholder="Location"
          value={locationInput}
          onChange={(e) => setLocationInput(e.target.value)}
          className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base outline-none xl:w-64"
        />

        <button
          type="submit"
          className="h-12 rounded-full bg-blue-500 px-8 font-semibold text-white hover:bg-blue-600"
        >
          Search
        </button>
      </form>

      <div className="mb-4 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-gray-600">
        Home / <span className="text-red-500">Recent Job Alert</span>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="grid gap-4 xl:grid-cols-[420px_1fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white">
          <div className="border-b border-slate-300 bg-slate-100 px-4 py-3 text-sm font-medium text-gray-700">
            Most Recent Jobs
          </div>

          {loading ? (
            <div className="p-4 text-sm text-gray-500">Loading jobs...</div>
          ) : visibleJobs.length === 0 ? (
            <div className="p-4 text-sm text-gray-500">No jobs found.</div>
          ) : (
            <div className="max-h-[560px] overflow-y-auto">
              {visibleJobs.map((job) => (
                <JobListItem
                  key={job.id}
                  job={job}
                  selected={selectedJob?.id === job.id}
                  onClick={handleSelectJob}
                />
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-300 bg-slate-50 p-4">
          {selectedJob ? (
            <>
              <div className="mb-4 flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border bg-white text-xl">
                    💼
                  </div>

                  <div>
                    <p className="text-sm text-gray-600">{selectedJob.company}</p>
                    <h2 className="text-xl font-bold text-gray-900">
                      {selectedJob.title}
                    </h2>
                    <p className="text-sm text-blue-600">
                      {selectedJob.job_type || "General"}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {selectedJob.location} / {selectedJob.job_type}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setShowGeneratePanel((prev) => !prev)}
                    className="rounded-full border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {showGeneratePanel ? "Hide Generator" : "Generate Cover Letter"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/dashboard/jobs/${selectedJob.id}/apply`)
                    }
                    className="rounded-full bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-600"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {showGeneratePanel && (
                <div className="mb-6">
                  <GenerateCoverLetterPanel
                    job={selectedJob}
                    onClose={() => setShowGeneratePanel(false)}
                  />
                </div>
              )}

              <div className="text-sm text-gray-800">
                <h3 className="mb-3 font-semibold text-gray-900">
                  Job Description
                </h3>

                {selectedJob.description
                  ?.split("\n")
                  .filter(Boolean)
                  .map((line, index) => (
                    <p key={index} className="mb-3 leading-6">
                      {line}
                    </p>
                  ))}
              </div>
            </>
          ) : (
            <div className="text-sm text-gray-500">
              Select a job to view details.
            </div>
          )}
        </div>
      </div>

      {!loading && jobs.length > visibleCount && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={handleLoadMore}
            className="rounded-full bg-blue-500 px-8 py-3 font-semibold text-white hover:bg-blue-600"
          >
            Load More
          </button>
        </div>
      )}
    </DashboardLayout>
  );
}