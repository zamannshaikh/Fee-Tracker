// models/Student.js
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  class: {
    type: String,
    required: true,
  },
  subjects: {
    type: [String], // or [String] if you want an array of subjects
    required: true,
  },
  monthlyFee: {
    type: Number,
    required: true,
  },
  totalPaid: {
    type: Number,
    default: 0,
  },
  pendingAmount: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true // adds createdAt and updatedAt
});

export default mongoose.model("Student", studentSchema);
