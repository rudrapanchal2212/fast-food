const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

const getFallbackRestaurants = (req) => req.app.locals.fallbackRestaurants || [];
const getFallbackMenuItems = (req) => req.app.locals.fallbackMenuItems || [];
const isDbConnected = () => mongoose.connection.readyState === 1;

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    if (!req.app.locals.dbConnected || !isDbConnected()) {
      return res.json(getFallbackRestaurants(req));
    }

    const restaurants = await Restaurant.find({ isApproved: true });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Register a new restaurant (public)
router.post('/register', async (req, res) => {
  try {
    const { name, cuisine, location, rating, imageUrl, ownerName, ownerPhone, ownerEmail, openingTime, closingTime } = req.body;

    if (!name || !cuisine || !location || !ownerName || !ownerPhone || !ownerEmail) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    const restaurant = await Restaurant.create({
      name,
      cuisine,
      location,
      rating: rating || 4.0,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
      ownerName,
      ownerPhone,
      ownerEmail,
      openingTime: openingTime || '09:00',
      closingTime: closingTime || '22:00',
      isApproved: true,
    });

    res.status(201).json({ message: 'Restaurant registered successfully!', restaurant });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get a single restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    if (!req.app.locals.dbConnected || !isDbConnected()) {
      const restaurant = getFallbackRestaurants(req).find((item) => item._id === req.params.id);
      if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
      return res.json(restaurant);
    }

    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: 'Restaurant not found' });
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get menu for a restaurant
router.get('/:id/menu', async (req, res) => {
  try {
    if (!req.app.locals.dbConnected || !isDbConnected()) {
      const menuItems = getFallbackMenuItems(req).filter((item) => item.restaurantId === req.params.id);
      return res.json(menuItems);
    }

    const menuItems = await MenuItem.find({ restaurantId: req.params.id });
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
