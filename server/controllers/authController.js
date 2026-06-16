const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

// @desc Register user
// @route POST /api/auth/register
const register = async (req, res) => {
  const { name, email, password, phone, role } = req.body;
  const allowedRoles = ['customer', 'owner'];
  const userRole = allowedRoles.includes(role) ? role : 'customer';

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password, phone, role: userRole });
  res.status(201).json({
    _id: user._id, name: user.name, email: user.email,
    role: user.role, token: generateToken(user._id)
  });
};

// @desc Login user
// @route POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  if (!user.isActive) return res.status(401).json({ message: 'Account disabled. Contact support.' });
  res.json({
    _id: user._id, name: user.name, email: user.email,
    role: user.role, staffType: user.staffType,
    restaurant: user.restaurant, avatar: user.avatar,
    token: generateToken(user._id)
  });
};

// @desc Get current user profile
// @route GET /api/auth/me
const getMe = async (req, res) => {
  const user = await User.findById(req.user._id).populate('restaurant', 'name logo status');
  res.json(user);
};

// @desc Update profile
// @route PUT /api/auth/profile
const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.name = req.body.name || user.name;
  user.phone = req.body.phone || user.phone;
  if (req.body.avatar) user.avatar = req.body.avatar;
  if (req.body.addresses) user.addresses = req.body.addresses;
  if (req.body.password) user.password = req.body.password;
  await user.save();
  res.json({ message: 'Profile updated', user });
};

module.exports = { register, login, getMe, updateProfile };
