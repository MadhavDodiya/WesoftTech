import api from "./api";

const extractError = (error, fallback) =>
  error?.response?.data?.message || error.message || fallback;

const normalizeProjectPayload = (payload) => {
  const techStack =
    typeof payload.techStack === "string"
      ? payload.techStack
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : Array.isArray(payload.techStack)
        ? payload.techStack
        : [];

  const output = {
    title: payload.title?.trim(),
    description: payload.description?.trim(),
    techStack
  };

  if (payload.image?.trim()) output.image = payload.image.trim();
  if (payload.githubLink?.trim()) output.githubLink = payload.githubLink.trim();
  if (payload.liveLink?.trim()) output.liveLink = payload.liveLink.trim();

  return output;
};

const projectService = {
  getProjects: async () => {
    try {
      const response = await api.get("/projects");
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to fetch projects"));
    }
  },

  createProject: async (payload) => {
    try {
      const response = await api.post("/projects", normalizeProjectPayload(payload));
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to create project"));
    }
  },

  updateProject: async (id, payload) => {
    try {
      const response = await api.put(`/projects/${id}`, normalizeProjectPayload(payload));
      return response.data.data;
    } catch (error) {
      throw new Error(extractError(error, "Failed to update project"));
    }
  },

  deleteProject: async (id) => {
    try {
      await api.delete(`/projects/${id}`);
    } catch (error) {
      throw new Error(extractError(error, "Failed to delete project"));
    }
  }
};

export default projectService;
