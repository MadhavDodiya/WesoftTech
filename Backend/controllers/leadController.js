import Lead from "../models/Lead.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createLead = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  const lead = await Lead.create({
    name,
    email,
    message
  });

  return res.status(201).json({
    success: true,
    message: "Message sent successfully",
    data: lead
  });
});

export const getLeads = asyncHandler(async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    data: leads
  });
});

export const deleteLead = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const lead = await Lead.findById(id);

  if (!lead) {
    res.status(404);
    throw new Error("Lead not found");
  }

  await lead.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Lead deleted"
  });
});
