const getApiBase = () =>
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export function getMediaUrl(path) {
  if (!path) return "";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  const apiBase = getApiBase();

  const baseWithoutApi = apiBase.endsWith("/api")
    ? apiBase.slice(0, -4)
    : apiBase.replace(/\/api\/?$/, "");

  return `${baseWithoutApi}${path}`;
}