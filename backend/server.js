require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const restaurantRoutes = require('./routes/restaurants');
const orderRoutes = require('./routes/orders');

const app = express();

// Fully open CORS for local development
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fast_fatehpura';

const fallbackRestaurants = [
  {
    _id: '1',
    name: 'Fatehpura Cafe #1',
    cuisine: 'North Indian • Fast Food',
    location: 'Fatehpura Circle',
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    isApproved: true,
  },
  {
    _id: '2',
    name: 'Spicy Bites',
    cuisine: 'Chinese • Street Food',
    location: 'Main Market',
    rating: 4.2,
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    isApproved: true,
  },
  {
    _id: '3',
    name: 'The Pizza Place',
    cuisine: 'Italian • Pizza',
    location: 'Lake Road',
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1604381536171-8bc681b94b0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    isApproved: true,
  }
];

const fallbackMenuItems = [
  {
    restaurantId: '1',
    name: 'Paneer Butter Masala',
    price: 250,
    description: 'Rich and creamy paneer curry.',
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
  },
  {
    restaurantId: '1',
    name: 'Garlic Naan',
    price: 50,
    description: 'Soft naan topped with garlic.',
    imageUrl: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
  },
  {
    restaurantId: '2',
    name: 'Hakka Noodles',
    price: 180,
    description: 'Spicy wok-tossed noodles.',
    imageUrl: 'https://images.unsplash.com/photo-1626804475297-4160aeeba1fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
  },
  {
    restaurantId: '3',
    name: 'Margherita Pizza',
    price: 300,
    description: 'Classic cheese and tomato pizza.',
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
  }
];

app.locals.dbConnected = false;
app.locals.fallbackRestaurants = fallbackRestaurants;
app.locals.fallbackMenuItems = fallbackMenuItems;

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
  res.send('Fast Fatehpura API is running...');
});

// Start Server
mongoose.connect(MONGO_URI)
  .then(() => {
    app.locals.dbConnected = true;
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    app.locals.dbConnected = false;
    console.error('Error connecting to MongoDB:', err);
    console.log('Starting server with in-memory fallback data for restaurant routes.');
    app.listen(PORT, () => console.log(`Server running on port ${PORT} (fallback mode)`));
  });
