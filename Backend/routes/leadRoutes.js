import express from "express";
import { body, param } from "express-validator";
import { createLead, deleteLead, getLeads } from "../controllers/leadController.js";
import adminOnly from "../middleware/adminMiddleware.js";
import { protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

router.post(
  "/contact",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("message")
      .trim()
      .isLength({ min: 10, max: 2000 })
      .withMessage("Message must be 10-2000 characters")
  ],
  validateRequest,
  createLead
);

router.get("/leads", protect, adminOnly, getLeads);

router.delete(
  "/leads/:id",
  protect,
  adminOnly,
  [param("id").isMongoId().withMessage("Invalid lead ID")],
  validateRequest,
  deleteLead
);

export default router;
