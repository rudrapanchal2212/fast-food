require('dotenv').config();
const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fast_fatehpura';

const restaurants = [
  { name: "Fatehpura Cafe #1", cuisine: "North Indian • Fast Food", location: "Fatehpura Circle", rating: 4.5, imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
  { name: "Spicy Bites", cuisine: "Chinese • Street Food", location: "Main Market", rating: 4.2, imageUrl: "https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
  { name: "The Pizza Place", cuisine: "Italian • Pizza", location: "Lake Road", rating: 4.7, imageUrl: "https://images.unsplash.com/photo-1604381536171-8bc681b94b0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
];

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB for seeding...');

    await Restaurant.deleteMany();
    await MenuItem.deleteMany();

    const createdRestaurants = await Restaurant.insertMany(restaurants);
    
    const menuItems = [
      { restaurantId: createdRestaurants[0]._id, name: "Paneer Butter Masala", price: 250, description: "Rich and creamy paneer curry.", imageUrl: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { restaurantId: createdRestaurants[0]._id, name: "Garlic Naan", price: 50, description: "Soft naan topped with garlic.", imageUrl: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { restaurantId: createdRestaurants[1]._id, name: "Hakka Noodles", price: 180, description: "Spicy wok-tossed noodles.", imageUrl: "https://images.unsplash.com/photo-1626804475297-4160aeeba1fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { restaurantId: createdRestaurants[2]._id, name: "Margherita Pizza", price: 300, description: "Classic cheese and tomato pizza.", imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
    ];

    await MenuItem.insertMany(menuItems);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedData();
