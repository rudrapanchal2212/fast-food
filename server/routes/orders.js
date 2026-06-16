const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { placeOrder, getMyOrders, getOrder, getRestaurantOrders, updateOrderStatus, assignDeliveryStaff, getAnalytics } = require('../controllers/orderController');

const attachIO = (io) => (req, res, next) => { req.io = io; next(); };

module.exports = (io) => {
  router.use(attachIO(io));
  router.post('/', protect, authorize('customer'), placeOrder);
  router.get('/my', protect, authorize('customer'), getMyOrders);
  router.get('/analytics', protect, authorize('admin'), getAnalytics);
  router.get('/restaurant/:restaurantId', protect, authorize('owner', 'staff', 'admin'), getRestaurantOrders);
  router.get('/:id', protect, getOrder);
  router.put('/:id/status', protect, authorize('owner', 'staff', 'admin'), updateOrderStatus);
  router.put('/:id/assign', protect, authorize('owner', 'staff', 'admin'), assignDeliveryStaff);
  return router;
};
