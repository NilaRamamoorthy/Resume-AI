import api from "./axios";

const BASE_URL = "/tools";

export const toolsApi = {
  webpageToPdf: async (url) => {
    try {
      const response = await api.post(
        `${BASE_URL}/webpage-to-pdf/`,
        { url },
        { responseType: "blob" } // important for PDF download
      );

      return response;
    } catch (error) {
      return { ok: false, error: error.message };
    }
  },

  webpageToImage: async (url) => {
    try {
      const response = await api.post(
        `${BASE_URL}/webpage-to-image/`,
        { url },
        { responseType: "blob" } // image file
      );

      return response;
    } catch (error) {
      return { ok: false, error: error.message };
    }
  },

  screenshot: async (url) => {
    try {
      const response = await api.post(
        `${BASE_URL}/screenshot/`,
        { url },
        { responseType: "blob" } // screenshot file
      );

      return response;
    } catch (error) {
      return { ok: false, error: error.message };
    }
  },
};
