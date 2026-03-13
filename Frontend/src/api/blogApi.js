import api from "./axios";

export const getBlogs = async ({ search = "" } = {}) => {
  const params = new URLSearchParams();

  if (search) params.append("search", search);

  const query = params.toString();
  const url = query ? `/blogs/?${query}` : "/blogs/";

  const res = await api.get(url);
  return res.data;
};

export const getBlogBySlug = async (slug) => {
  const res = await api.get(`/blogs/${slug}/`);
  return res.data;
};