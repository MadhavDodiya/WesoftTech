import api from "./api";

const extractError = (error, fallback) =>
  error?.response?.data?.message || error.message || fallback;

const leadService = {
  submitLead: async (payload) => {
    try {
      const response = await api.post("/contact", payload);
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to send message"));
    }
  },

  getLeads: async () => {
    try {
      const response = await api.get("/leads");
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to fetch leads"));
    }
  },

  deleteLead: async (id) => {
    try {
      await api.delete(`/leads/${id}`);
    } catch (error) {
      throw new Error(extractError(error, "Failed to delete lead"));
    }
  }
};

export default leadService;
