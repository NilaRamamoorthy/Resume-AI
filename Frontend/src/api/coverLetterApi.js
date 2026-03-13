import api from "./axios";

export const getCoverLetters = async () => {
  const res = await api.get("/cover-letters/");
  return res.data;
};

export const getCoverLetterById = async (id) => {
  const res = await api.get(`/cover-letters/${id}/`);
  return res.data;
};

export const createCoverLetter = async (payload = {}) => {
  const defaultLetter = {
    title: "Untitled Cover Letter",
    template_name: "formal-letter",
    data: {
      full_name: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      hiring_manager: "",
      company_name: "",
      company_address: "",
      job_title: "",
      letter_body: "",
      closing_text: "Sincerely,",
      signature_name: "",
    },
    ...payload,
  };

  const res = await api.post("/cover-letters/", defaultLetter);
  return res.data;
};

export const updateCoverLetter = async (id, payload) => {
  const res = await api.put(`/cover-letters/${id}/`, payload);
  return res.data;
};

export const deleteCoverLetter = async (id) => {
  const res = await api.delete(`/cover-letters/${id}/`);
  return res.data;
};

export const downloadCoverLetterPdf = async (id) => {
  const res = await api.get(`/cover-letters/${id}/download-pdf/`, {
    responseType: "blob",
  });
  return res.data;
};