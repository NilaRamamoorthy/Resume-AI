export default function CoverLetterEditorForm({ letter, setLetter }) {
  const data = letter?.data || {};

  const handleTitleChange = (value) => {
    setLetter((prev) => ({
      ...prev,
      title: value,
    }));
  };

  const handleDataChange = (field, value) => {
    setLetter((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        [field]: value,
      },
    }));
  };

  if (!letter) return null;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-6 text-lg font-bold text-gray-900">Edit Cover Letter</h3>

      <div className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Cover Letter Title
          </label>
          <input
            type="text"
            value={letter.title || ""}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
            placeholder="Untitled Cover Letter"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <input
            type="text"
            placeholder="Full Name"
            value={data.full_name || ""}
            onChange={(e) => handleDataChange("full_name", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="email"
            placeholder="Email"
            value={data.email || ""}
            onChange={(e) => handleDataChange("email", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="text"
            placeholder="Phone"
            value={data.phone || ""}
            onChange={(e) => handleDataChange("phone", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="text"
            placeholder="Location"
            value={data.location || ""}
            onChange={(e) => handleDataChange("location", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="text"
            placeholder="LinkedIn URL"
            value={data.linkedin || ""}
            onChange={(e) => handleDataChange("linkedin", e.target.value)}
            className="w-full rounded-xl border px-4 py-3 md:col-span-2"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <input
            type="text"
            placeholder="Hiring Manager"
            value={data.hiring_manager || ""}
            onChange={(e) => handleDataChange("hiring_manager", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="text"
            placeholder="Company Name"
            value={data.company_name || ""}
            onChange={(e) => handleDataChange("company_name", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="text"
            placeholder="Job Title"
            value={data.job_title || ""}
            onChange={(e) => handleDataChange("job_title", e.target.value)}
            className="w-full rounded-xl border px-4 py-3 md:col-span-2"
          />

          <textarea
            rows="4"
            placeholder="Company Address"
            value={data.company_address || ""}
            onChange={(e) => handleDataChange("company_address", e.target.value)}
            className="w-full rounded-xl border px-4 py-3 md:col-span-2"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Cover Letter Body
          </label>
          <textarea
            rows="12"
            placeholder="Write the full body of your cover letter..."
            value={data.letter_body || ""}
            onChange={(e) => handleDataChange("letter_body", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <input
            type="text"
            placeholder="Closing Text"
            value={data.closing_text || ""}
            onChange={(e) => handleDataChange("closing_text", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="text"
            placeholder="Signature Name"
            value={data.signature_name || ""}
            onChange={(e) => handleDataChange("signature_name", e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
          />
        </div>
      </div>
    </div>
  );
}