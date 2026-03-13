import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getJobById, applyToJob } from "../../api/jobApi";
import { getResumes } from "../../api/resumeApi";
import useAuthStore from "../../store/authStore";

export default function JobApplyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const [job, setJob] = useState(null);
  const [resumes, setResumes] = useState([]);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    current_location: "",
    years_of_experience: "",
    linkedin_url: "",
    portfolio_url: "",
    current_company: "",
    current_job_title: "",
    expected_salary: "",
    notice_period: "",
    work_authorization: "",
    fit_statement: "",
    resume: "",
    agreed_to_terms: false,
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [jobData, resumesData] = await Promise.all([
          getJobById(id),
          getResumes(),
        ]);

        setJob(jobData);
        setResumes(resumesData);

        setForm((prev) => ({
          ...prev,
          full_name: user?.username || "",
          email: user?.email || "",
          resume: resumesData[0]?.id || "",
        }));
      } catch {
        setError("Failed to load application form.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, user]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const payload = {
        ...form,
        resume: form.resume || null,
      };

      await applyToJob(id, payload);
      setSuccess("Your application has been submitted successfully.");

      setTimeout(() => {
        navigate("/dashboard/jobs");
      }, 1500);
    } catch (err) {
      if (err.response?.data) {
        const firstError = Object.values(err.response.data)[0];
        setError(Array.isArray(firstError) ? firstError[0] : "Failed to submit application.");
      } else {
        setError("Failed to submit application.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Apply for Job">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <p className="text-gray-600">Loading application form...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (error && !job) {
    return (
      <DashboardLayout title="Apply for Job">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-600">
          {error}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Apply for Job">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/dashboard/jobs"
          className="inline-flex rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Back to Jobs
        </Link>

        <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
          <div className="border-b pb-6">
            <p className="text-sm font-medium text-blue-600">Job Application</p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              {job?.title}
            </h1>
            <p className="mt-2 text-gray-600">
              {job?.company} • {job?.location} • {job?.job_type}
            </p>
          </div>

          {success && (
            <div className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-8">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Personal Information</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="rounded-xl border px-4 py-3"
                  required
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  className="rounded-xl border px-4 py-3"
                  required
                />
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  className="rounded-xl border px-4 py-3"
                  required
                />
                <input
                  name="current_location"
                  value={form.current_location}
                  onChange={handleChange}
                  placeholder="Current location"
                  className="rounded-xl border px-4 py-3"
                />
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">Professional Details</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input
                  name="years_of_experience"
                  value={form.years_of_experience}
                  onChange={handleChange}
                  placeholder="Years of experience"
                  className="rounded-xl border px-4 py-3"
                />
                <input
                  name="current_company"
                  value={form.current_company}
                  onChange={handleChange}
                  placeholder="Current company"
                  className="rounded-xl border px-4 py-3"
                />
                <input
                  name="current_job_title"
                  value={form.current_job_title}
                  onChange={handleChange}
                  placeholder="Current job title"
                  className="rounded-xl border px-4 py-3"
                />
                <input
                  name="expected_salary"
                  value={form.expected_salary}
                  onChange={handleChange}
                  placeholder="Expected salary"
                  className="rounded-xl border px-4 py-3"
                />
                <input
                  name="notice_period"
                  value={form.notice_period}
                  onChange={handleChange}
                  placeholder="Notice period"
                  className="rounded-xl border px-4 py-3"
                />
                <select
                  name="work_authorization"
                  value={form.work_authorization}
                  onChange={handleChange}
                  className="rounded-xl border px-4 py-3"
                >
                  <option value="">Work authorization</option>
                  <option value="yes">Authorized to work</option>
                  <option value="no">Not authorized</option>
                  <option value="need_sponsorship">Need sponsorship</option>
                </select>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">Links & Resume</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input
                  name="linkedin_url"
                  value={form.linkedin_url}
                  onChange={handleChange}
                  placeholder="LinkedIn profile URL"
                  className="rounded-xl border px-4 py-3"
                />
                <input
                  name="portfolio_url"
                  value={form.portfolio_url}
                  onChange={handleChange}
                  placeholder="Portfolio / GitHub URL"
                  className="rounded-xl border px-4 py-3"
                />
                <select
                  name="resume"
                  value={form.resume}
                  onChange={handleChange}
                  className="rounded-xl border px-4 py-3 md:col-span-2"
                >
                  <option value="">Select a resume</option>
                  {resumes.map((resume) => (
                    <option key={resume.id} value={resume.id}>
                      {resume.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">Application Statement</h2>
              <textarea
                name="fit_statement"
                value={form.fit_statement}
                onChange={handleChange}
                rows="6"
                placeholder="Tell us why you are a good fit for this role..."
                className="mt-4 w-full rounded-xl border px-4 py-3"
              />
            </div>

            <label className="flex items-start gap-3 rounded-xl border bg-gray-50 px-4 py-4">
              <input
                type="checkbox"
                name="agreed_to_terms"
                checked={form.agreed_to_terms}
                onChange={handleChange}
                className="mt-1"
              />
              <span className="text-sm text-gray-700">
                I confirm that the information provided is accurate and I agree to submit this application.
              </span>
            </label>

            <div className="flex flex-wrap gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>

              <Link
                to="/dashboard/jobs"
                className="rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}