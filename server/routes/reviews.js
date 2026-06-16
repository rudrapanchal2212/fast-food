const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { addReview, getReviews, replyReview } = require('../controllers/reviewController');

router.post('/', protect, authorize('customer'), addReview);
router.get('/:restaurantId', getReviews);
router.put('/:id/reply', protect, authorize('owner', 'admin'), replyReview);

module.exports = router;
