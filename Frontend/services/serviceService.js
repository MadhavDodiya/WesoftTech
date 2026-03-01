import api from "./api";

const extractError = (error, fallback) =>
  error?.response?.data?.message || error.message || fallback;

const normalizeServicePayload = (payload) => {
  const output = {
    title: payload.title?.trim(),
    description: payload.description?.trim()
  };

  if (payload.icon?.trim()) {
    output.icon = payload.icon.trim();
  }

  return output;
};

const serviceService = {
  getServices: async () => {
    try {
      const response = await api.get("/services");
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to fetch services"));
    }
  },

  createService: async (payload) => {
    try {
      const response = await api.post("/services", normalizeServicePayload(payload));
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to create service"));
    }
  },

  updateService: async (id, payload) => {
    try {
      const response = await api.put(`/services/${id}`, normalizeServicePayload(payload));
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to update service"));
    }
  },

  deleteService: async (id) => {
    try {
      await api.delete(`/services/${id}`);
    } catch (error) {
      throw new Error(extractError(error, "Failed to delete service"));
    }
  }
};

export default serviceService;
