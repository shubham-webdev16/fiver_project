const Bid = require('../models/bid');

exports.createBid = async (req, res) => {
  if (req.user.role !== 'freelancer') return res.status(403).json({ message: 'Only freelancers can bid' });
  const bid = new Bid({ ...req.body, freelancer: req.user._id });
  await bid.save();
  res.status(201).json(bid);
};

exports.getBidsForJob = async (req, res) => {
  const bids = await Bid.find({ job: req.params.jobId }).populate('freelancer', 'name');
  res.json(bids);
};