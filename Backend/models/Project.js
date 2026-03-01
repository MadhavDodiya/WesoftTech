import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true
    },
    techStack: {
      type: [String],
      default: []
    },
    image: {
      type: String,
      default: ""
    },
    githubLink: {
      type: String,
      default: ""
    },
    liveLink: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
