import Job from "../models/job.js";

// @desc    Get jobs with filters + pagination
// @route   GET /api/jobs
// @access  Private
export const getJobs = async (req, res, next) => {
  try {
    let { role, location, minPay, page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const filter = {};
    if (role) filter.title = new RegExp(role, "i"); // case-insensitive search
    if (location) filter.location = new RegExp(location, "i");
    if (minPay) filter.payMin = { $gte: parseInt(minPay) };

    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      page,
      limit,
      count: jobs.length,
      jobs
    });
  } catch (err) {
    next(err);
  }
};


// @desc    Get single job detail
// @route   GET /api/jobs/:id
// @access  Private
export const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch (err) {
    next(err);
  }
};