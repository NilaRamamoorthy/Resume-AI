import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getPlans, subscribeToPlan } from "../../api/subscriptionApi";
import useSubscriptionStore from "../../store/subscriptionStore";

function getDisplayPrice(plan, cycle) {
  const base = Number(plan.price || 0);
  if (cycle === "yearly") return Math.round(base * 10);
  return base;
}

export default function DashboardPricingPage() {
  const location = useLocation();
  const fetchSubscription = useSubscriptionStore((state) => state.fetchSubscription);

  const [plans, setPlans] = useState([]);
  const [billingCycle, setBillingCycle] = useState(location.state?.billingCycle || "monthly");
  const [selectedPlan, setSelectedPlan] = useState(location.state?.selectedPlan || "");
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getPlans();
        setPlans(data);
      } catch {
        setError("Failed to load plans.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const sortedPlans = useMemo(() => {
    return [...plans].sort((a, b) => Number(a.price) - Number(b.price));
  }, [plans]);

  const handleSubscribe = async (plan) => {
    try {
      setSubscribing(true);
      setError("");
      setMessage("");

      await subscribeToPlan(plan.slug);
      await fetchSubscription();

      setMessage(`You are now subscribed to the ${plan.name} plan.`);
      setSelectedPlan(plan.slug);
    } catch {
      setError("Failed to subscribe to the selected plan.");
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <DashboardLayout title="Plans & Pricing">
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Choose the right plan for your workflow
          </h2>
          <p className="mt-3 text-slate-600">
            Upgrade your account to unlock more AI, cover letters, exports, and advanced tools.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="rounded-full bg-slate-200 p-1">
            <button
              type="button"
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-full px-8 py-3 text-lg font-semibold transition ${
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
              className={`rounded-full px-8 py-3 text-lg font-semibold transition ${
                billingCycle === "yearly"
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-700"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>

        {message && (
          <div className="mx-auto max-w-2xl rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-[420px] animate-pulse rounded-3xl border bg-white" />
            ))}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {sortedPlans.map((plan) => {
              const displayPrice = getDisplayPrice(plan, billingCycle);
              const isPopular = plan.is_popular;
              const isSelected = selectedPlan === plan.slug;

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl border bg-white p-8 shadow-sm ${
                    isPopular ? "border-blue-300 ring-2 ring-blue-100" : "border-slate-200"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-sm font-semibold text-white">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-4xl font-bold text-blue-600">{plan.name}</h3>
                  <p className="mt-3 min-h-[48px] text-sm text-slate-600">
                    {plan.description}
                  </p>

                  <div className="mt-6">
                    <span className="text-5xl font-bold text-slate-900">₹{displayPrice}</span>
                    <span className="ml-1 text-base text-blue-600">
                      /{billingCycle === "monthly" ? "month" : "year"}
                    </span>
                  </div>

                  <ul className="mt-8 space-y-4 text-slate-700">
                    {(plan.features || []).map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="mt-1 text-blue-600">✔</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    disabled={subscribing || isSelected}
                    onClick={() => handleSubscribe(plan)}
                    className="mt-8 w-full rounded-full bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-70"
                  >
                    {isSelected ? "Current Plan" : "Choose Plan"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}