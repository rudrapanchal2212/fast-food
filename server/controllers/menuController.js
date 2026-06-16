const MenuItem = require('../models/MenuItem');
const Restaurant = require('../models/Restaurant');

// @desc Get menu for a restaurant
// @route GET /api/menu/:restaurantId
const getMenu = async (req, res) => {
  const items = await MenuItem.find({ restaurant: req.params.restaurantId, isAvailable: true });
  // Group by category
  const grouped = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
  res.json({ items, grouped });
};

// @desc Get all menu (owner/staff)
// @route GET /api/menu/:restaurantId/all
const getMenuAll = async (req, res) => {
  const items = await MenuItem.find({ restaurant: req.params.restaurantId }).sort({ category: 1, name: 1 });
  res.json(items);
};

// @desc Add menu item
// @route POST /api/menu
const addMenuItem = async (req, res) => {
  const restaurant = await Restaurant.findById(req.body.restaurantId);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  if (req.user.role !== 'admin' && restaurant.owner.toString() !== req.user._id.toString() &&
      (!req.user.restaurant || req.user.restaurant.toString() !== restaurant._id.toString())) {
    return res.status(403).json({ message: 'Not authorized' });
  }
  const item = await MenuItem.create({ ...req.body, restaurant: req.body.restaurantId });
  res.status(201).json(item);
};

// @desc Update menu item
// @route PUT /api/menu/:id
const updateMenuItem = async (req, res) => {
  const item = await MenuItem.findById(req.params.id).populate('restaurant');
  if (!item) return res.status(404).json({ message: 'Item not found' });
  if (req.user.role !== 'admin' && item.restaurant.owner.toString() !== req.user._id.toString() &&
      (!req.user.restaurant || req.user.restaurant.toString() !== item.restaurant._id.toString())) {
    return res.status(403).json({ message: 'Not authorized' });
  }
  Object.assign(item, req.body);
  await item.save();
  res.json(item);
};

// @desc Delete menu item
// @route DELETE /api/menu/:id
const deleteMenuItem = async (req, res) => {
  const item = await MenuItem.findById(req.params.id).populate('restaurant');
  if (!item) return res.status(404).json({ message: 'Item not found' });
  if (req.user.role !== 'admin' && item.restaurant.owner.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not authorized' });
  }
  await item.deleteOne();
  res.json({ message: 'Menu item deleted' });
};

module.exports = { getMenu, getMenuAll, addMenuItem, updateMenuItem, deleteMenuItem };
