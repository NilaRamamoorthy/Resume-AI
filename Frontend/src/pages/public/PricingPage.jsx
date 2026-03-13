import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PublicLayout from "../../layouts/PublicLayout";
import { getPlans } from "../../api/subscriptionApi";
import useAuthStore from "../../store/authStore";

function getDisplayPrice(plan, cycle) {
  const base = Number(plan.price || 0);

  if (cycle === "yearly") {
    return Math.round(base * 10);
  }

  return base;
}

function getButtonText(plan) {
  if (plan.slug === "starter") return "Start for free";
  if (plan.slug === "team") return "Contact Sales";
  return "Upgrade to Pro";
}

export default function PricingPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [plans, setPlans] = useState([]);
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice] = useState(location.state?.message || "");

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPlans();
        setPlans(data);
      } catch {
        setError("Failed to load pricing plans.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const sortedPlans = useMemo(() => {
    return [...plans].sort((a, b) => Number(a.price) - Number(b.price));
  }, [plans]);

  const handleSelectPlan = (plan) => {
    if (plan.slug === "team") {
      window.location.href = "mailto:support@resumeai.com?subject=Team Plan Inquiry";
      return;
    }

    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          message: "Login to subscribe to a plan.",
          redirectTo: "/pricing",
          selectedPlan: plan.slug,
          billingCycle,
        },
      });
      return;
    }

    navigate("/dashboard/pricing", {
      state: {
        selectedPlan: plan.slug,
        billingCycle,
      },
    });
  };

  return (
    <PublicLayout>
      <section className="min-h-[calc(100vh-120px)] px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 md:text-5xl">
              Simple Pricing for your Next Career Move
            </h1>
            <p className="mx-auto mt-3 max-w-3xl text-base text-slate-600 md:text-lg">
              Generate resumes and cover letters with AI. Start free and upgrade when you need more power.
            </p>
          </div>

          <div className="mt-6 flex justify-center">
            <div className="rounded-full bg-slate-200 p-1">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`rounded-full px-6 py-2.5 text-base font-semibold transition md:px-8 ${
                  billingCycle === "monthly"
                    ? "bg-slate-700 text-white"
                    : "text-slate-700"
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={`rounded-full px-6 py-2.5 text-base font-semibold transition md:px-8 ${
                  billingCycle === "yearly"
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-700"
                }`}
              >
                Yearly
              </button>
            </div>
          </div>

          {notice && (
            <div className="mx-auto mt-5 max-w-2xl rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
              {notice}
            </div>
          )}

          {error && (
            <div className="mx-auto mt-5 max-w-2xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {loading ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-[360px] animate-pulse rounded-3xl border bg-white"
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {sortedPlans.map((plan) => {
                const displayPrice = getDisplayPrice(plan, billingCycle);
                const isPopular = plan.is_popular;

                return (
                  <div
                    key={plan.id}
                    className={`relative rounded-3xl border bg-white p-6 shadow-sm ${
                      isPopular ? "border-blue-300 ring-2 ring-blue-100" : "border-slate-200"
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white">
                        Most Popular
                      </div>
                    )}

                    <h2 className="text-3xl font-bold text-blue-600">
                      {plan.name}
                    </h2>

                    <p className="mt-2 min-h-[40px] text-sm text-slate-600">
                      {plan.description}
                    </p>

                    <div className="mt-5">
                      <span className="text-4xl font-bold text-slate-900">
                        ₹{displayPrice}
                      </span>
                      <span className="ml-1 text-sm text-blue-600">
                        /{billingCycle === "monthly" ? "month" : "year"}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-slate-700">
                      {(plan.features || []).map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <span className="mt-0.5 text-blue-600">✔</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan)}
                      className="mt-7 w-full rounded-full bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                      {getButtonText(plan)}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}