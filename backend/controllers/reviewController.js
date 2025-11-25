const Review = require('../models/review');
const User = require('../models/user');

exports.createReview = async (req, res) => {
  const review = new Review({ ...req.body, reviewer: req.user._id });
  await review.save();
  const reviews = await Review.find({ reviewee: req.body.reviewee });
  const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  await User.findByIdAndUpdate(req.body.reviewee, { rating: avgRating });
  res.status(201).json(review);
};