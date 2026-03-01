import express from "express";
import { body, param } from "express-validator";
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject
} from "../controllers/projectController.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

router.get("/", getProjects);

router.post(
  "/",
  protect,
  adminOnly,
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("techStack")
      .optional()
      .custom((value) => Array.isArray(value) || typeof value === "string")
      .withMessage("Tech stack must be an array or comma-separated string"),
    body("image")
      .optional({ values: "falsy" })
      .isURL()
      .withMessage("Image must be a valid URL"),
    body("githubLink")
      .optional({ values: "falsy" })
      .isURL()
      .withMessage("GitHub link must be a valid URL"),
    body("liveLink")
      .optional({ values: "falsy" })
      .isURL()
      .withMessage("Live link must be a valid URL")
  ],
  validateRequest,
  createProject
);

router.put(
  "/:id",
  protect,
  adminOnly,
  [
    param("id").isMongoId().withMessage("Invalid project ID"),
    body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
    body("description")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Description cannot be empty"),
    body("techStack")
      .optional()
      .custom((value) => Array.isArray(value) || typeof value === "string")
      .withMessage("Tech stack must be an array or comma-separated string"),
    body("image")
      .optional({ values: "falsy" })
      .isURL()
      .withMessage("Image must be a valid URL"),
    body("githubLink")
      .optional({ values: "falsy" })
      .isURL()
      .withMessage("GitHub link must be a valid URL"),
    body("liveLink")
      .optional({ values: "falsy" })
      .isURL()
      .withMessage("Live link must be a valid URL")
  ],
  validateRequest,
  updateProject
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  [param("id").isMongoId().withMessage("Invalid project ID")],
  validateRequest,
  deleteProject
);

export default router;
