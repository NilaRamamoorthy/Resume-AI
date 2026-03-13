import api from "./axios";

export const getPlans = async () => {
  const res = await api.get("/subscriptions/plans/");
  return res.data;
};

export const getMySubscription = async () => {
  const res = await api.get("/subscriptions/my-subscription/");
  return res.data;
};

export const subscribeToPlan = async (planSlug) => {
  const res = await api.post("/subscriptions/subscribe/", {
    plan_slug: planSlug,
  });
  return res.data;
};