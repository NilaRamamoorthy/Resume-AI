import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import PublicLayout from "../../layouts/PublicLayout";
import { getBlogBySlug } from "../../api/blogApi";
import { getMediaUrl } from "../../utils/getMediaUrl";

export default function BlogDetailPage() {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getBlogBySlug(slug);
        setBlog(data);
      } catch {
        setError("Failed to load blog");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return (
      <PublicLayout>
        <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <p className="text-gray-600">Loading blog...</p>
          </div>
        </section>
      </PublicLayout>
    );
  }

  if (error || !blog) {
    return (
      <PublicLayout>
        <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-red-600">
            {error || "Blog not found"}
          </div>
        </section>
      </PublicLayout>
    );
  }

  const publishedDate = blog.published_at
    ? new Date(blog.published_at).toLocaleDateString()
    : "";

  const imageUrl = getMediaUrl(blog.image);

  return (
    <PublicLayout>
      <article className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <Link
          to="/blogs"
          className="inline-flex rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          Back to Blogs
        </Link>

        <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
            <span>{blog.author || "Admin"}</span>
            {publishedDate && <span>{publishedDate}</span>}
          </div>

          <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-900">
            {blog.title}
          </h1>

          {blog.excerpt && (
            <p className="mt-4 text-lg leading-7 text-gray-600">
              {blog.excerpt}
            </p>
          )}

          {imageUrl ? (
            <img
              src={imageUrl}
              alt={blog.title}
              className="mt-8 h-72 w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="mt-8 h-72 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100" />
          )}

          <div className="mt-8">
            {blog.content?.split("\n").filter(Boolean).map((paragraph, index) => (
              <p key={index} className="mb-4 leading-8 text-gray-700">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>
    </PublicLayout>
  );
}