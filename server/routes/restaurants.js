const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  registerRestaurant, getRestaurants, getRestaurant, getMyRestaurant,
  updateRestaurant, getPendingRestaurants, updateRestaurantStatus,
  createStaff, getStaff, getAllRestaurantsAdmin
} = require('../controllers/restaurantController');

router.get('/', getRestaurants);
router.post('/register', protect, authorize('owner'), registerRestaurant);
router.get('/my', protect, authorize('owner', 'staff'), getMyRestaurant);
router.get('/pending', protect, authorize('admin'), getPendingRestaurants);
router.get('/admin/all', protect, authorize('admin'), getAllRestaurantsAdmin);
router.get('/:id', getRestaurant);
router.put('/:id', protect, authorize('owner', 'admin'), updateRestaurant);
router.put('/:id/status', protect, authorize('admin'), updateRestaurantStatus);
router.post('/:id/staff', protect, authorize('owner', 'admin'), createStaff);
router.get('/:id/staff', protect, authorize('owner', 'admin', 'staff'), getStaff);

module.exports = router;
