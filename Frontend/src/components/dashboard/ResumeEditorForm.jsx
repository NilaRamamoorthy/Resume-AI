import AISummaryGenerator from "./AISummaryGenerator";
import AIBulletImprover from "./AIBulletImprover";
function updatePersonalInfo(data, field, value) {
  return {
    ...data,
    personal_info: {
      ...data.personal_info,
      [field]: value,
    },
  };
}

function updateListItem(data, section, index, field, value) {
  const updated = [...(data[section] || [])];
  updated[index] = {
    ...updated[index],
    [field]: value,
  };

  return {
    ...data,
    [section]: updated,
  };
}

function addListItem(data, section, itemTemplate) {
  return {
    ...data,
    [section]: [...(data[section] || []), itemTemplate],
  };
}

function removeListItem(data, section, index) {
  return {
    ...data,
    [section]: (data[section] || []).filter((_, i) => i !== index),
  };
}

export default function ResumeEditorForm({
  resume,
  setResume,
  activeSection,
}) {
  const data = resume?.data || {};

  const handleTitleChange = (value) => {
    setResume((prev) => ({
      ...prev,
      title: value,
    }));
  };

  const handlePersonalChange = (field, value) => {
    setResume((prev) => ({
      ...prev,
      data: updatePersonalInfo(prev.data, field, value),
    }));
  };

  const handleSummaryChange = (value) => {
    setResume((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        summary: value,
      },
    }));
  };

  const handleSkillsChange = (value) => {
    const skillsArray = value
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    setResume((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        skills: skillsArray,
      },
    }));
  };

  const handleCertificationChange = (value) => {
    const certArray = value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    setResume((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        certifications: certArray,
      },
    }));
  };

  if (!resume) return null;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="mb-6 text-lg font-bold text-gray-900">Edit Resume</h3>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Resume Title
          </label>
          <input
            type="text"
            value={resume.title || ""}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="w-full rounded-xl border px-4 py-3"
            placeholder="Untitled Resume"
          />
        </div>

        {activeSection === "personal_info" && (
          <div className="space-y-4">
            <h4 className="text-base font-semibold">Personal Information</h4>

            <input
              type="text"
              placeholder="Full Name"
              value={data.personal_info?.full_name || ""}
              onChange={(e) => handlePersonalChange("full_name", e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />

            <input
              type="email"
              placeholder="Email"
              value={data.personal_info?.email || ""}
              onChange={(e) => handlePersonalChange("email", e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />

            <input
              type="text"
              placeholder="Phone"
              value={data.personal_info?.phone || ""}
              onChange={(e) => handlePersonalChange("phone", e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />

            <input
              type="text"
              placeholder="Location"
              value={data.personal_info?.location || ""}
              onChange={(e) => handlePersonalChange("location", e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />

            <input
              type="text"
              placeholder="LinkedIn URL"
              value={data.personal_info?.linkedin || ""}
              onChange={(e) => handlePersonalChange("linkedin", e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />

            <input
              type="text"
              placeholder="GitHub URL"
              value={data.personal_info?.github || ""}
              onChange={(e) => handlePersonalChange("github", e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />
          </div>
        )}

        {activeSection === "summary" && (
  <div className="space-y-6">
    <div>
      <h4 className="mb-3 text-base font-semibold">Professional Summary</h4>
      <textarea
        rows="8"
        placeholder="Write a short professional summary..."
        value={data.summary || ""}
        onChange={(e) => handleSummaryChange(e.target.value)}
        className="w-full rounded-xl border px-4 py-3"
      />
    </div>

    <AISummaryGenerator
      onUseSummary={(summary) => handleSummaryChange(summary)}
    />
  </div>
)}

       {activeSection === "experience" && (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h4 className="text-base font-semibold">Experience</h4>
      <button
        type="button"
        onClick={() =>
          setResume((prev) => ({
            ...prev,
            data: addListItem(prev.data, "experience", {
              job_title: "",
              company: "",
              start_date: "",
              end_date: "",
              description: "",
            }),
          }))
        }
        className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
      >
        + Add Experience
      </button>
    </div>

    {(data.experience || []).length === 0 && (
      <p className="text-sm text-gray-500">No experience added yet.</p>
    )}

    {(data.experience || []).map((item, index) => (
      <div key={index} className="space-y-4 rounded-2xl border p-4">
        <input
          type="text"
          placeholder="Job Title"
          value={item.job_title || ""}
          onChange={(e) =>
            setResume((prev) => ({
              ...prev,
              data: updateListItem(
                prev.data,
                "experience",
                index,
                "job_title",
                e.target.value
              ),
            }))
          }
          className="w-full rounded-xl border px-4 py-3"
        />

        <input
          type="text"
          placeholder="Company"
          value={item.company || ""}
          onChange={(e) =>
            setResume((prev) => ({
              ...prev,
              data: updateListItem(
                prev.data,
                "experience",
                index,
                "company",
                e.target.value
              ),
            }))
          }
          className="w-full rounded-xl border px-4 py-3"
        />

        <div className="grid gap-3 md:grid-cols-2">
          <input
            type="text"
            placeholder="Start Date"
            value={item.start_date || ""}
            onChange={(e) =>
              setResume((prev) => ({
                ...prev,
                data: updateListItem(
                  prev.data,
                  "experience",
                  index,
                  "start_date",
                  e.target.value
                ),
              }))
            }
            className="w-full rounded-xl border px-4 py-3"
          />

          <input
            type="text"
            placeholder="End Date"
            value={item.end_date || ""}
            onChange={(e) =>
              setResume((prev) => ({
                ...prev,
                data: updateListItem(
                  prev.data,
                  "experience",
                  index,
                  "end_date",
                  e.target.value
                ),
              }))
            }
            className="w-full rounded-xl border px-4 py-3"
          />
        </div>

        <textarea
          rows="5"
          placeholder="Describe your responsibilities and achievements"
          value={item.description || ""}
          onChange={(e) =>
            setResume((prev) => ({
              ...prev,
              data: updateListItem(
                prev.data,
                "experience",
                index,
                "description",
                e.target.value
              ),
            }))
          }
          className="w-full rounded-xl border px-4 py-3"
        />

        <AIBulletImprover
          currentText={item.description || ""}
          onUse={(improvedText) =>
            setResume((prev) => ({
              ...prev,
              data: updateListItem(
                prev.data,
                "experience",
                index,
                "description",
                improvedText
              ),
            }))
          }
        />

        <button
          type="button"
          onClick={() =>
            setResume((prev) => ({
              ...prev,
              data: removeListItem(prev.data, "experience", index),
            }))
          }
          className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600"
        >
          Remove
        </button>
      </div>
    ))}
  </div>
)}
        {activeSection === "education" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold">Education</h4>
              <button
                onClick={() =>
                  setResume((prev) => ({
                    ...prev,
                    data: addListItem(prev.data, "education", {
                      degree: "",
                      institution: "",
                      start_date: "",
                      end_date: "",
                    }),
                  }))
                }
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                + Add Education
              </button>
            </div>

            {(data.education || []).length === 0 && (
              <p className="text-sm text-gray-500">No education added yet.</p>
            )}

            {(data.education || []).map((item, index) => (
              <div key={index} className="space-y-3 rounded-2xl border p-4">
                <input
                  type="text"
                  placeholder="Degree"
                  value={item.degree || ""}
                  onChange={(e) =>
                    setResume((prev) => ({
                      ...prev,
                      data: updateListItem(
                        prev.data,
                        "education",
                        index,
                        "degree",
                        e.target.value
                      ),
                    }))
                  }
                  className="w-full rounded-xl border px-4 py-3"
                />

                <input
                  type="text"
                  placeholder="Institution"
                  value={item.institution || ""}
                  onChange={(e) =>
                    setResume((prev) => ({
                      ...prev,
                      data: updateListItem(
                        prev.data,
                        "education",
                        index,
                        "institution",
                        e.target.value
                      ),
                    }))
                  }
                  className="w-full rounded-xl border px-4 py-3"
                />

                <div className="grid gap-3 md:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Start Date"
                    value={item.start_date || ""}
                    onChange={(e) =>
                      setResume((prev) => ({
                        ...prev,
                        data: updateListItem(
                          prev.data,
                          "education",
                          index,
                          "start_date",
                          e.target.value
                        ),
                      }))
                    }
                    className="w-full rounded-xl border px-4 py-3"
                  />

                  <input
                    type="text"
                    placeholder="End Date"
                    value={item.end_date || ""}
                    onChange={(e) =>
                      setResume((prev) => ({
                        ...prev,
                        data: updateListItem(
                          prev.data,
                          "education",
                          index,
                          "end_date",
                          e.target.value
                        ),
                      }))
                    }
                    className="w-full rounded-xl border px-4 py-3"
                  />
                </div>

                <button
                  onClick={() =>
                    setResume((prev) => ({
                      ...prev,
                      data: removeListItem(prev.data, "education", index),
                    }))
                  }
                  className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {activeSection === "skills" && (
          <div>
            <h4 className="mb-3 text-base font-semibold">Skills</h4>
            <textarea
              rows="6"
              placeholder="Enter skills separated by commas"
              value={(data.skills || []).join(", ")}
              onChange={(e) => handleSkillsChange(e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />
          </div>
        )}

        {activeSection === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-semibold">Projects</h4>
              <button
                onClick={() =>
                  setResume((prev) => ({
                    ...prev,
                    data: addListItem(prev.data, "projects", {
                      name: "",
                      tech_stack: "",
                      description: "",
                    }),
                  }))
                }
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
              >
                + Add Project
              </button>
            </div>

            {(data.projects || []).length === 0 && (
              <p className="text-sm text-gray-500">No projects added yet.</p>
            )}

            {(data.projects || []).map((item, index) => (
              <div key={index} className="space-y-3 rounded-2xl border p-4">
                <input
                  type="text"
                  placeholder="Project Name"
                  value={item.name || ""}
                  onChange={(e) =>
                    setResume((prev) => ({
                      ...prev,
                      data: updateListItem(
                        prev.data,
                        "projects",
                        index,
                        "name",
                        e.target.value
                      ),
                    }))
                  }
                  className="w-full rounded-xl border px-4 py-3"
                />

                <input
                  type="text"
                  placeholder="Tech Stack"
                  value={item.tech_stack || ""}
                  onChange={(e) =>
                    setResume((prev) => ({
                      ...prev,
                      data: updateListItem(
                        prev.data,
                        "projects",
                        index,
                        "tech_stack",
                        e.target.value
                      ),
                    }))
                  }
                  className="w-full rounded-xl border px-4 py-3"
                />

                <textarea
                  rows="5"
                  placeholder="Project Description"
                  value={item.description || ""}
                  onChange={(e) =>
                    setResume((prev) => ({
                      ...prev,
                      data: updateListItem(
                        prev.data,
                        "projects",
                        index,
                        "description",
                        e.target.value
                      ),
                    }))
                  }
                  className="w-full rounded-xl border px-4 py-3"
                />

                <button
                  onClick={() =>
                    setResume((prev) => ({
                      ...prev,
                      data: removeListItem(prev.data, "projects", index),
                    }))
                  }
                  className="rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {activeSection === "certifications" && (
          <div>
            <h4 className="mb-3 text-base font-semibold">Certifications</h4>
            <textarea
              rows="6"
              placeholder="Enter certifications separated by commas"
              value={(data.certifications || []).join(", ")}
              onChange={(e) => handleCertificationChange(e.target.value)}
              className="w-full rounded-xl border px-4 py-3"
            />
          </div>
        )}
      </div>
    </div>
  );
}