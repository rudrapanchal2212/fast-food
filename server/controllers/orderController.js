const Order = require('../models/Order');
const Restaurant = require('../models/Restaurant');

// @desc Place order (COD only)
// @route POST /api/orders
const placeOrder = async (req, res) => {
  const { restaurantId, items, deliveryAddress, couponCode, specialInstructions } = req.body;
  const restaurant = await Restaurant.findById(restaurantId);
  if (!restaurant || restaurant.status !== 'approved') return res.status(400).json({ message: 'Restaurant not available' });
  if (!restaurant.isOpen) return res.status(400).json({ message: 'Restaurant is currently closed' });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = restaurant.deliveryFee || 40;
  const totalAmount = subtotal + deliveryFee;

  const order = await Order.create({
    customer: req.user._id,
    restaurant: restaurantId,
    items,
    deliveryAddress,
    subtotal,
    deliveryFee,
    tax: 0,
    totalAmount,
    paymentMethod: 'cod',
    couponCode,
    specialInstructions,
    statusHistory: [{ status: 'placed', updatedBy: req.user._id }]
  });

  // Notify restaurant via socket
  if (req.io) req.io.to(`restaurant_${restaurantId}`).emit('new_order', { ...order.toObject(), customer: req.user });
  res.status(201).json({ order });
};

// @desc Get customer's orders
// @route GET /api/orders/my
const getMyOrders = async (req, res) => {
  const orders = await Order.find({ customer: req.user._id })
    .populate('restaurant', 'name logo')
    .sort({ createdAt: -1 });
  res.json(orders);
};

// @desc Get single order
// @route GET /api/orders/:id
const getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('restaurant', 'name logo phone address')
    .populate('customer', 'name phone')
    .populate('deliveryStaff', 'name phone');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const isOwner = order.customer._id.toString() === req.user._id.toString();
  const isRestaurantStaff = req.user.restaurant && order.restaurant._id.toString() === req.user.restaurant.toString();
  if (!isOwner && !isRestaurantStaff && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }
  res.json(order);
};

// @desc Get orders for restaurant (owner/staff)
// @route GET /api/orders/restaurant/:restaurantId
const getRestaurantOrders = async (req, res) => {
  const { status, date } = req.query;
  let query = { restaurant: req.params.restaurantId };
  if (status) query.status = status;
  if (date) {
    const start = new Date(date); start.setHours(0, 0, 0, 0);
    const end = new Date(date); end.setHours(23, 59, 59, 999);
    query.createdAt = { $gte: start, $lte: end };
  }
  const orders = await Order.find(query)
    .populate('customer', 'name phone')
    .populate('deliveryStaff', 'name phone')
    .sort({ createdAt: -1 });
  res.json(orders);
};

// @desc Update order status
// @route PUT /api/orders/:id/status
const updateOrderStatus = async (req, res) => {
  const { status, note } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  const validFlow = {
    placed: ['accepted', 'cancelled'],
    accepted: ['preparing'],
    preparing: ['ready'],
    ready: ['assigned'],
    assigned: ['out_for_delivery'],
    out_for_delivery: ['delivered'],
    delivered: [],
    cancelled: []
  };

  if (!validFlow[order.status]?.includes(status)) {
    return res.status(400).json({ message: `Cannot move from ${order.status} to ${status}` });
  }

  order.status = status;
  order.statusHistory.push({ status, note, updatedBy: req.user._id });
  if (status === 'delivered') {
    order.deliveredAt = new Date();
    await Restaurant.findByIdAndUpdate(order.restaurant, { $inc: { totalOrders: 1, totalRevenue: order.totalAmount } });
  }
  await order.save();

  // Emit real-time event
  if (req.io) {
    req.io.to(`order_${order._id}`).emit('order_update', { orderId: order._id, status, note });
    req.io.to(`restaurant_${order.restaurant}`).emit('order_status_update', { orderId: order._id, status });
  }
  res.json(order);
};

// @desc Assign delivery staff
// @route PUT /api/orders/:id/assign
const assignDeliveryStaff = async (req, res) => {
  const { deliveryStaffId } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id,
    { deliveryStaff: deliveryStaffId, status: 'assigned', $push: { statusHistory: { status: 'assigned', updatedBy: req.user._id } } },
    { new: true }
  ).populate('deliveryStaff', 'name phone');
  if (req.io) req.io.to(`order_${order._id}`).emit('order_update', { orderId: order._id, status: 'assigned', deliveryStaff: order.deliveryStaff });
  res.json(order);
};

// @desc Admin analytics
// @route GET /api/orders/analytics
const getAnalytics = async (req, res) => {
  const totalOrders = await Order.countDocuments({ status: 'delivered' });
  const totalRevenue = await Order.aggregate([{ $match: { status: 'delivered' } }, { $group: { _id: null, total: { $sum: '$totalAmount' } } }]);
  const ordersToday = await Order.countDocuments({ createdAt: { $gte: new Date(new Date().setHours(0,0,0,0)) } });
  const topRestaurants = await Order.aggregate([
    { $match: { status: 'delivered' } },
    { $group: { _id: '$restaurant', count: { $sum: 1 }, revenue: { $sum: '$totalAmount' } } },
    { $sort: { revenue: -1 } }, { $limit: 5 },
    { $lookup: { from: 'restaurants', localField: '_id', foreignField: '_id', as: 'restaurant' } }
  ]);
  res.json({ totalOrders, totalRevenue: totalRevenue[0]?.total || 0, ordersToday, topRestaurants });
};

module.exports = { placeOrder, getMyOrders, getOrder, getRestaurantOrders, updateOrderStatus, assignDeliveryStaff, getAnalytics };
