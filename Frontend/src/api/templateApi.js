import api from "./axios";

export const getTemplates = async ({ type = "", search = "" } = {}) => {
  const params = new URLSearchParams();

  if (type) params.append("type", type);
  if (search) params.append("search", search);

  const query = params.toString();
  const url = query ? `/templates/?${query}` : "/templates/";

  const res = await api.get(url);
  return res.data;
};

export const getResumeTemplates = async () => {
  const res = await api.get("/templates/?type=resume");
  return res.data;
};