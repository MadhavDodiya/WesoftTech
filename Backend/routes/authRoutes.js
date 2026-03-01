import express from "express";
import { body } from "express-validator";
import { loginAdmin, registerAdmin } from "../controllers/authController.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters"),
    body("adminSecret").optional().isString().withMessage("Admin secret must be a string")
  ],
  validateRequest,
  registerAdmin
);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password").notEmpty().withMessage("Password is required")
  ],
  validateRequest,
  loginAdmin
);

export default router;
