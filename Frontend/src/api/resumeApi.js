import api from "./axios";

export const getResumes = async () => {
  const res = await api.get("/resumes/");
  return res.data;
};

export const getResumeById = async (id) => {
  const res = await api.get(`/resumes/${id}/`);
  return res.data;
};

export const createResume = async (payload = {}) => {
  const defaultResume = {
    title: "Untitled Resume",
    template_name: "classic",
    data: {
      personal_info: {
        full_name: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        github: "",
      },
      summary: "",
      experience: [],
      education: [],
      skills: [],
      projects: [],
      certifications: [],
    },
    ...payload,
  };

  const res = await api.post("/resumes/", defaultResume);
  return res.data;
};

export const updateResume = async (id, payload) => {
  const res = await api.put(`/resumes/${id}/`, payload);
  return res.data;
};

export const deleteResume = async (id) => {
  const res = await api.delete(`/resumes/${id}/`);
  return res.data;
};

export const downloadResumePdf = async (id) => {
  const res = await api.get(`/resumes/${id}/download-pdf/`, {
    responseType: "blob",
  });
  return res.data;
};