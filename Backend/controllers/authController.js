import bcrypt from "bcryptjs";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";

const formatUserResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role
});

export const registerAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, adminSecret } = req.body;

  if (process.env.ADMIN_REGISTRATION_KEY) {
    if (!adminSecret || adminSecret !== process.env.ADMIN_REGISTRATION_KEY) {
      res.status(403);
      throw new Error("Invalid admin registration key");
    }
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(409);
    throw new Error("Email already registered");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "admin"
  });

  const token = generateToken({ id: user._id, role: user.role });

  return res.status(201).json({
    success: true,
    message: "Admin registered successfully",
    data: {
      user: formatUserResponse(user),
      token
    }
  });
});

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const token = generateToken({ id: user._id, role: user.role });

  return res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: formatUserResponse(user),
      token
    }
  });
});
