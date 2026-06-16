const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) return res.status(401).json({ message: 'User not found' });
      if (!req.user.isActive) return res.status(401).json({ message: 'Account is disabled' });
      next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }
  if (!token) return res.status(401).json({ message: 'Not authorized, no token' });
};

const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: `Role '${req.user.role}' is not authorized` });
  }
  next();
};

const authorizeStaffType = (...types) => (req, res, next) => {
  if (req.user.role === 'admin') return next();
  if (!types.includes(req.user.staffType)) {
    return res.status(403).json({ message: `Staff type '${req.user.staffType}' is not authorized` });
  }
  next();
};

const sameRestaurant = async (req, res, next) => {
  if (req.user.role === 'admin') return next();
  const restaurantId = req.params.restaurantId || req.body.restaurantId || req.params.id;
  if (!req.user.restaurant || req.user.restaurant.toString() !== restaurantId) {
    return res.status(403).json({ message: 'Access denied: not your restaurant' });
  }
  next();
};

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '30d' });
};

module.exports = { protect, authorize, authorizeStaffType, sameRestaurant, generateToken };
