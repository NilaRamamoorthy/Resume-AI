import api from "./axios";

export const generateSummary = async (payload) => {
  const res = await api.post("/ai/generate-summary/", payload);
  return res.data;
};

export const improveBullet = async (text) => {
  const res = await api.post("/ai/improve-bullet/", { text });
  return res.data;
};

export const askAssistant = async (question) => {
  const res = await api.post("/ai/assistant/", { question });
  return res.data;
};

export const generateCoverLetterFromResumeAndJob = async (resumeId, jobId) => {
  const res = await api.post("/ai/generate-cover-letter/", {
    resume_id: resumeId,
    job_id: jobId,
  });
  return res.data;
};