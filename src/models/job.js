import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    payMin: { type: Number, required: true },
    payMax: { type: Number, required: true },
    description: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const Job = mongoose.model("Job", jobSchema);
export default Job;
