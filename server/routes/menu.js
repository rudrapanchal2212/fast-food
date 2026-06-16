const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { getMenu, getMenuAll, addMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');

router.get('/:restaurantId', getMenu);
router.get('/:restaurantId/all', protect, authorize('owner', 'staff', 'admin'), getMenuAll);
router.post('/', protect, authorize('owner', 'staff', 'admin'), addMenuItem);
router.put('/:id', protect, authorize('owner', 'staff', 'admin'), updateMenuItem);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteMenuItem);

module.exports = router;
