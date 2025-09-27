import Application from "../models/application.js";
import Job from "../models/job.js";

// @desc    Apply to a job
// @route   POST /api/jobs/:id/apply
// @access  Private
export const applyToJob = async (req, res, next) => {
  try {
    const jobId = req.params.id;
    const userId = req.user.id;

    // check if job exists
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    // check if already applied
    const existing = await Application.findOne({ jobId, userId });
    if (existing) {
      return res.status(400).json({ message: "You already applied for this job" });
    }

    // create new application
    const application = await Application.create({ jobId, userId });

    res.status(201).json({
      id: application._id,
      jobId: application.jobId,
      userId: application.userId,
      status: application.status,
      createdAt: application.createdAt
    });
  } catch (err) {
    next(err);
  }
};

export const getMyApplications = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const applications = await Application.find({ userId })
      .populate("jobId", "title company location payMin payMax description");

    const formatted = applications.map((app) => ({
      id: app._id,
      status: app.status,
      appliedAt: app.createdAt,
      job: {
        id: app.jobId._id,
        title: app.jobId.title,
        company: app.jobId.company,
        location: app.jobId.location,
        payMin: app.jobId.payMin,
        payMax: app.jobId.payMax,
        description: app.jobId.description,
      },
    }));

    res.json({ count: formatted.length, applications: formatted });
  } catch (err) {
    next(err);
  }
};