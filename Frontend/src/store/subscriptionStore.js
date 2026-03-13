import { create } from "zustand";
import { getMySubscription } from "../api/subscriptionApi";

const useSubscriptionStore = create((set) => ({
  subscription: null,
  loading: false,

  fetchSubscription: async () => {
    try {
      set({ loading: true });
      const data = await getMySubscription();
      set({ subscription: data, loading: false });
    } catch (error) {
      set({
        subscription: {
          plan_name: "Starter",
          plan_slug: "starter",
          is_active: true,
          is_default: true,
        },
        loading: false,
      });
    }
  },

  setSubscription: (subscription) => set({ subscription }),
}));

export default useSubscriptionStore;