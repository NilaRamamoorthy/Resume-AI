import api from "./axios";

export const getCart = async () => {
  const res = await api.get("/templates/cart/");
  return res.data;
};

export const addToCart = async (templateId) => {
  const res = await api.post("/templates/cart/add/", {
    template_id: templateId,
  });
  return res.data;
};

export const removeCartItem = async (id) => {
  const res = await api.delete(`/templates/cart/remove/${id}/`);
  return res.data;
};

export const checkoutCart = async () => {
  const res = await api.post("/templates/cart/checkout/");
  return res.data;
};

export const getPurchasedTemplates = async () => {
  const res = await api.get("/templates/purchased/");
  return res.data;
};