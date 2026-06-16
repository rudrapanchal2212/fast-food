const Review = require('../models/Review');
const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');

// @desc Add review
// @route POST /api/reviews
const addReview = async (req, res) => {
  const { orderId, restaurantId, rating, comment, foodRating, deliveryRating, images } = req.body;
  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (order.customer.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not your order' });
  if (order.status !== 'delivered') return res.status(400).json({ message: 'Can only review delivered orders' });
  if (order.isReviewed) return res.status(400).json({ message: 'Already reviewed this order' });

  const review = await Review.create({ customer: req.user._id, restaurant: restaurantId, order: orderId, rating, comment, foodRating, deliveryRating, images });
  order.isReviewed = true;
  await order.save();

  // Update restaurant rating
  const allReviews = await Review.find({ restaurant: restaurantId });
  const avgRating = allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length;
  await Restaurant.findByIdAndUpdate(restaurantId, { rating: Math.round(avgRating * 10) / 10, totalRatings: allReviews.length });

  res.status(201).json(review);
};

// @desc Get reviews for restaurant
// @route GET /api/reviews/:restaurantId
const getReviews = async (req, res) => {
  const reviews = await Review.find({ restaurant: req.params.restaurantId, isVisible: true })
    .populate('customer', 'name avatar').sort({ createdAt: -1 });
  res.json(reviews);
};

// @desc Owner reply to review
// @route PUT /api/reviews/:id/reply
const replyReview = async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: 'Review not found' });
  review.reply = req.body.reply;
  review.repliedAt = new Date();
  await review.save();
  res.json(review);
};

module.exports = { addReview, getReviews, replyReview };
