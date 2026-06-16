const Restaurant = require('../models/Restaurant');
const User = require('../models/User');

// @desc Submit restaurant registration request
// @route POST /api/restaurants/register
const registerRestaurant = async (req, res) => {
  const existing = await Restaurant.findOne({ owner: req.user._id });
  if (existing) return res.status(400).json({ message: 'You already have a restaurant submitted' });
  const restaurant = await Restaurant.create({ ...req.body, owner: req.user._id, status: 'pending' });
  await User.findByIdAndUpdate(req.user._id, { restaurant: restaurant._id });
  res.status(201).json({ message: 'Restaurant registration submitted for admin approval', restaurant });
};

// @desc Get all approved restaurants (public)
// @route GET /api/restaurants
const getRestaurants = async (req, res) => {
  const { search, cuisine, category, sort } = req.query;
  let query = { status: 'approved' };
  if (search) query.name = { $regex: search, $options: 'i' };
  if (cuisine) query.cuisine = { $in: cuisine.split(',') };
  if (category) query.category = { $in: category.split(',') };
  let sortObj = { createdAt: -1 };
  if (sort === 'rating') sortObj = { rating: -1 };
  if (sort === 'delivery') sortObj = { avgDeliveryTime: 1 };
  const restaurants = await Restaurant.find(query).sort(sortObj).populate('owner', 'name email');
  res.json(restaurants);
};

// @desc Get single restaurant (public)
// @route GET /api/restaurants/:id
const getRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id).populate('owner', 'name email phone');
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json(restaurant);
};

// @desc Get owner's restaurant
// @route GET /api/restaurants/my
const getMyRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findOne({ owner: req.user._id }).populate('staff', 'name email staffType');
  if (!restaurant) return res.status(404).json({ message: 'No restaurant found' });
  res.json(restaurant);
};

// @desc Update restaurant
// @route PUT /api/restaurants/:id
const updateRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  if (restaurant.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }
  const protectedFields = ['owner', 'status', 'gstDocument', 'fssaiDocument'];
  protectedFields.forEach(f => delete req.body[f]);
  Object.assign(restaurant, req.body);
  await restaurant.save();
  res.json(restaurant);
};

// @desc Get all pending restaurants (admin)
// @route GET /api/restaurants/pending
const getPendingRestaurants = async (req, res) => {
  const restaurants = await Restaurant.find({ status: 'pending' }).populate('owner', 'name email phone');
  res.json(restaurants);
};

// @desc Approve / reject restaurant (admin)
// @route PUT /api/restaurants/:id/status
const updateRestaurantStatus = async (req, res) => {
  const { status, adminNote } = req.body;
  const restaurant = await Restaurant.findByIdAndUpdate(
    req.params.id,
    { status, adminNote },
    { new: true }
  );
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  res.json({ message: `Restaurant ${status}`, restaurant });
};

// @desc Create staff account for restaurant
// @route POST /api/restaurants/:id/staff
const createStaff = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
  if (restaurant.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }
  const { name, email, password, staffType } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already in use' });
  const staff = await User.create({
    name, email, password,
    role: 'staff', staffType,
    restaurant: restaurant._id
  });
  restaurant.staff.push(staff._id);
  await restaurant.save();
  res.status(201).json({ message: 'Staff account created', staff: { _id: staff._id, name: staff.name, email: staff.email, staffType: staff.staffType } });
};

// @desc Get staff of restaurant
// @route GET /api/restaurants/:id/staff
const getStaff = async (req, res) => {
  const staff = await User.find({ restaurant: req.params.id, role: 'staff' }).select('-password');
  res.json(staff);
};

// @desc Admin - get all restaurants
// @route GET /api/restaurants/admin/all
const getAllRestaurantsAdmin = async (req, res) => {
  const restaurants = await Restaurant.find().populate('owner', 'name email').sort({ createdAt: -1 });
  res.json(restaurants);
};

module.exports = {
  registerRestaurant, getRestaurants, getRestaurant, getMyRestaurant,
  updateRestaurant, getPendingRestaurants, updateRestaurantStatus,
  createStaff, getStaff, getAllRestaurantsAdmin
};
