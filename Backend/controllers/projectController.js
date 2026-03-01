import Project from "../models/Project.js";
import asyncHandler from "../utils/asyncHandler.js";

const normalizeTechStack = (techStack) => {
  if (Array.isArray(techStack)) {
    return techStack.map((item) => `${item}`.trim()).filter(Boolean);
  }

  if (typeof techStack === "string") {
    return techStack
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    data: projects
  });
});

export const createProject = asyncHandler(async (req, res) => {
  const { title, description, techStack, image, githubLink, liveLink } = req.body;

  const project = await Project.create({
    title,
    description,
    techStack: normalizeTechStack(techStack),
    image: image || "",
    githubLink: githubLink || "",
    liveLink: liveLink || ""
  });

  return res.status(201).json({
    success: true,
    message: "Project created",
    data: project
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const project = await Project.findById(id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  const updated = await Project.findByIdAndUpdate(
    id,
    {
      ...req.body,
      techStack:
        req.body.techStack !== undefined
          ? normalizeTechStack(req.body.techStack)
          : project.techStack
    },
    { new: true, runValidators: true }
  );

  return res.status(200).json({
    success: true,
    message: "Project updated",
    data: updated
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const project = await Project.findById(id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  await project.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Project deleted"
  });
});
