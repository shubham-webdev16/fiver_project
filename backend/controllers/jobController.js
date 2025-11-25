const Job = require('../models/job');

exports.createJob = async (req, res) => {
  if (req.user.role !== 'client') return res.status(403).json({ message: 'Only clients can post jobs' });
  const job = new Job({ ...req.body, client: req.user._id });
  await job.save();
  res.status(201).json(job);
};

exports.getJobs = async (req, res) => {
  const jobs = await Job.find().populate('client', 'name');
  res.json(jobs);
};

exports.getJobById = async (req, res) => {
  const job = await Job.findById(req.params.id).populate('client', 'name');
  res.json(job);
};