import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Service title is required"],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, "Service description is required"],
      trim: true
    },
    icon: {
      type: String,
      default: "BsCodeSlash"
    }
  },
  { timestamps: true }
);

const Service = mongoose.model("Service", serviceSchema);

export default Service;
