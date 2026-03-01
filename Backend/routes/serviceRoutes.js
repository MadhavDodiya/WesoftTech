import express from "express";
import { body, param } from "express-validator";
import {
  createService,
  deleteService,
  getServices,
  updateService
} from "../controllers/serviceController.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

router.get("/", getServices);

router.post(
  "/",
  protect,
  adminOnly,
  [
    body("title").trim().notEmpty().withMessage("Title is required"),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("icon").optional().isString().withMessage("Icon must be a string")
  ],
  validateRequest,
  createService
);

router.put(
  "/:id",
  protect,
  adminOnly,
  [
    param("id").isMongoId().withMessage("Invalid service ID"),
    body("title").optional().trim().notEmpty().withMessage("Title cannot be empty"),
    body("description")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Description cannot be empty"),
    body("icon").optional().isString().withMessage("Icon must be a string")
  ],
  validateRequest,
  updateService
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  [param("id").isMongoId().withMessage("Invalid service ID")],
  validateRequest,
  deleteService
);

export default router;
