import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import TemplateTabs from "../../components/shared/TemplateTabs";
import TemplateCard from "../../components/dashboard/TemplateCard";
import { getTemplates } from "../../api/templateApi";
import { createResume } from "../../api/resumeApi";
import { getPurchasedTemplates } from "../../api/cartApi";
import useSubscriptionStore from "../../store/subscriptionStore";

export default function TemplatesDashboardPage() {
  const navigate = useNavigate();
  const subscription = useSubscriptionStore((state) => state.subscription);

  const [activeType, setActiveType] = useState("resume");
  const [search, setSearch] = useState("");
  const [templates, setTemplates] = useState([]);
  const [purchasedTemplateIds, setPurchasedTemplateIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const currentPlanSlug =
    subscription?.plan?.slug ||
    subscription?.plan_slug ||
    "starter";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [templatesData, purchasedData] = await Promise.all([
          getTemplates({ type: activeType, search }),
          getPurchasedTemplates(),
        ]);

        setTemplates(templatesData);
        setPurchasedTemplateIds(purchasedData.purchased_template_ids || []);
      } catch {
        setError("Failed to load templates");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeType, search]);

  const handleUseTemplate = async (template) => {
    try {
      if (template.template_type !== "resume") {
        setError(
          "Resume flow is ready now. Cover letter and website builder will come next."
        );
        return;
      }

      setCreating(true);
      setError("");

      const newResume = await createResume({
        title: `${template.name} Resume`,
        template_name: template.name.toLowerCase(),
      });

      navigate(`/dashboard/resumes/${newResume.id}/edit`);
    } catch {
      setError("Failed to create resume from template");
    } finally {
      setCreating(false);
    }
  };

  const handleAddedToCart = () => {
    navigate("/dashboard/cart");
  };

  return (
    <DashboardLayout title="Templates">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold text-gray-900">Template Library</h2>
        <p className="mt-2 text-gray-500">
          Choose a template and start building faster.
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

      {creating && (
        <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          Creating resume from template...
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
            Try another category or search keyword.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((template) => {
            const isPurchased = purchasedTemplateIds.includes(template.id);
            const canUse =
              template.is_free ||
              ["pro", "team"].includes(currentPlanSlug) ||
              isPurchased;

            return (
              <TemplateCard
                key={template.id}
                template={template}
                onSelect={handleUseTemplate}
                canUse={canUse}
                isPurchased={isPurchased}
                onAddedToCart={handleAddedToCart}
              />
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}