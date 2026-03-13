import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import BlogCard from "../../components/shared/BlogCard";
import { getBlogs } from "../../api/blogApi";

export default function BlogsDashboardPage() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getBlogs({ search });
        setBlogs(data);
      } catch {
        setError("Failed to load blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(inputValue.trim());
  };

  return (
    <DashboardLayout title="Blogs">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold text-gray-900">Career Blogs</h2>
        <p className="mt-2 text-gray-500">
          Read resume, interview, and career guidance content.
        </p>
      </div>

      <form
        onSubmit={handleSearchSubmit}
        className="mt-8 flex flex-col gap-4 md:flex-row"
      >
        <input
          type="text"
          placeholder="Search blogs"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full rounded-xl border bg-white px-4 py-3 md:max-w-md"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      {error && (
        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-96 animate-pulse rounded-2xl border bg-white"
            />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed bg-white p-10 text-center">
          <h3 className="text-2xl font-bold text-gray-900">No blogs found</h3>
          <p className="mt-2 text-gray-500">Try another keyword.</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} dashboard />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}