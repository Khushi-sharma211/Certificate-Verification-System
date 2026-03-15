import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true
    },
    studentName: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    course: {
      type: String,
      required: true
    },
    year: {
      type: Number
    },
    issueDate: {
      type: Date,
      default: Date.now
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User" // admin
    }
  },
  { timestamps: true }
);

export default mongoose.model("Certificate", certificateSchema);