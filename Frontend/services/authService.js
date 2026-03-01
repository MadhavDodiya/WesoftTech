import api from "./api";

const extractError = (error, fallback) =>
  error?.response?.data?.message || error.message || fallback;

const authService = {
  register: async (payload) => {
    try {
      const response = await api.post("/auth/register", payload);
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Registration failed"));
    }
  },

  login: async (credentials) => {
    try {
      const response = await api.post("/auth/login", credentials);
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Login failed"));
    }
  }
};

export default authService;
