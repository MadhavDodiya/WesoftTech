import Service from "../models/Service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getServices = asyncHandler(async (req, res) => {
  const services = await Service.find().sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    data: services
  });
});

export const createService = asyncHandler(async (req, res) => {
  const { title, description, icon } = req.body;

  const service = await Service.create({
    title,
    description,
    icon: icon || "BsCodeSlash"
  });

  return res.status(201).json({
    success: true,
    message: "Service created",
    data: service
  });
});

export const updateService = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const service = await Service.findById(id);

  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }

  const updated = await Service.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true
  });

  return res.status(200).json({
    success: true,
    message: "Service updated",
    data: updated
  });
});

export const deleteService = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const service = await Service.findById(id);

  if (!service) {
    res.status(404);
    throw new Error("Service not found");
  }

  await service.deleteOne();

  return res.status(200).json({
    success: true,
    message: "Service deleted"
  });
});
