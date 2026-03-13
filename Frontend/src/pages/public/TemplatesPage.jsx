import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PublicLayout from "../../layouts/PublicLayout";
import TemplateTabs from "../../components/shared/TemplateTabs";
import TemplateCard from "../../components/dashboard/TemplateCard";
import { getTemplates } from "../../api/templateApi";

export default function TemplatesPage() {
  const navigate = useNavigate();

  const [activeType, setActiveType] = useState("resume");
  const [search, setSearch] = useState("");
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getTemplates({ type: activeType, search });
        setTemplates(data);
      } catch {
        setError("Failed to load templates");
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, [activeType, search]);

  const handleUseTemplate = () => {
    navigate("/signup");
  };

  const handleAddedToCart = () => {
    navigate("/login", {
      state: {
        message: "Login to add premium templates to your cart.",
        redirectTo: "/templates",
      },
    });
  };

  return (
    <PublicLayout>
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900">Templates</h1>
          <p className="mt-3 text-lg text-gray-600">
            Explore professional resume, cover letter, and portfolio templates.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <TemplateTabs activeType={activeType} onChange={setActiveType} />

          <input
            type="text"
            placeholder="Search templates"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border bg-white px-4 py-3 lg:w-80"
          />
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-2xl border bg-white"
              />
            ))}
          </div>
        ) : templates.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed bg-white p-10 text-center">
            <h3 className="text-2xl font-bold text-gray-900">No templates found</h3>
            <p className="mt-2 text-gray-500">
              Try a different search or template category.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {templates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onSelect={handleUseTemplate}
                canUse={template.is_free}
                isPurchased={false}
                onAddedToCart={handleAddedToCart}
              />
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
}