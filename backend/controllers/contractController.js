const Contract = require('../models/contract');
const Job = require('../models/job');

exports.createContract = async (req, res) => {
  const { jobId, freelancerId, milestones } = req.body;
  const job = await Job.findById(jobId);
  if (job.client.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Unauthorized' });
  const contract = new Contract({ job: jobId, client: req.user._id, freelancer: freelancerId, milestones });
  await contract.save();
  await Job.findByIdAndUpdate(jobId, { status: 'in-progress' });
  res.status(201).json(contract);
};

exports.getContract = async (req, res) => {
  const contract = await Contract.findById(req.params.id).populate('job client freelancer');
  res.json(contract);
};