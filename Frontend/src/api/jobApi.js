import api from "./axios";

export const getJobs = async ({ search = "", location = "" } = {}) => {
  const params = new URLSearchParams();

  if (search) params.append("search", search);
  if (location) params.append("location", location);

  const query = params.toString();
  const url = query ? `/jobs/?${query}` : "/jobs/";

  const res = await api.get(url);
  return res.data;
};

export const getJobById = async (id) => {
  const res = await api.get(`/jobs/${id}/`);
  return res.data;
};

export const applyToJob = async (jobId, payload) => {
  const res = await api.post(`/jobs/${jobId}/apply/`, payload);
  return res.data;
};