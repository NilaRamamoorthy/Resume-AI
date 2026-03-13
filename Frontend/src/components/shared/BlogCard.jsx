import { Link } from "react-router-dom";
import { getMediaUrl } from "../../utils/getMediaUrl";

export default function BlogCard({ blog, dashboard = false }) {
  const publishedDate = blog.published_at
    ? new Date(blog.published_at).toLocaleDateString()
    : "";

  const linkTo = dashboard
    ? `/dashboard/blogs/${blog.slug}`
    : `/blogs/${blog.slug}`;

  const imageUrl = getMediaUrl(blog.image);

  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={blog.title}
          className="h-52 w-full object-cover"
        />
      ) : (
        <div className="flex h-52 items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
          <div className="text-center">
            <p className="text-lg font-bold text-gray-700">Blog Cover</p>
            <p className="mt-1 text-sm text-gray-500">{blog.title}</p>
          </div>
        </div>
      )}

      <div className="p-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
          <span>{blog.author || "Admin"}</span>
          {publishedDate && <span>{publishedDate}</span>}
        </div>

        <h3 className="mt-3 line-clamp-2 text-xl font-bold text-gray-900">
          {blog.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
          {blog.excerpt}
        </p>

        <Link
          to={linkTo}
          className="mt-5 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}