require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to DB...');

  // Clear existing
  await User.deleteMany({});
  await Restaurant.deleteMany({});
  await MenuItem.deleteMany({});
  console.log('Cleared existing data');

  // Create users — passwords hashed automatically by model pre-save hook
  const admin = await User.create({ name: 'Admin', email: 'admin@fastfatehpura.com', password: 'admin123', role: 'admin', isActive: true });

  const owner1 = await User.create({ name: 'Rajesh Sharma', email: 'rajesh@gmail.com', password: 'owner123', role: 'owner', phone: '9876543210' });
  const owner2 = await User.create({ name: 'Priya Patel', email: 'priya@gmail.com', password: 'owner123', role: 'owner', phone: '9876543211' });

  await User.create({ name: 'Aman Verma', email: 'aman@gmail.com', password: 'customer123', role: 'customer', phone: '9999999999' });

  // Create restaurants
  const rest1 = await Restaurant.create({
    name: 'Fatehpura Dhaba',
    description: 'Authentic North Indian cuisine with rich gravies and fresh tandoor',
    owner: owner1._id,
    category: ['North Indian', 'Punjabi'],
    cuisine: ['North Indian', 'Punjabi', 'Tandoor'],
    address: { street: 'Main Bazar, Fatehpura', city: 'Fatehpura', pincode: '311001' },
    phone: '9876543210',
    email: 'rajesh@gmail.com',
    coverImage: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800',
    logo: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200',
    status: 'approved',
    rating: 4.3,
    totalRatings: 245,
    avgDeliveryTime: 35,
    deliveryFee: 30,
    minOrderAmount: 150,
    isOpen: true,
    gstNumber: 'GST123456789',
    fssaiNumber: 'FSSAI987654321',
    offers: [{ title: '20% off on first order', description: 'Use code FIRST20', discountPercent: 20, minOrderAmount: 200, code: 'FIRST20', isActive: true }],
    tags: ['trending', 'popular']
  });

  const rest2 = await Restaurant.create({
    name: 'Pizza Paradise',
    description: 'Wood-fired authentic Italian pizzas with fresh ingredients',
    owner: owner2._id,
    category: ['Pizza', 'Italian', 'Fast Food'],
    cuisine: ['Italian', 'Continental'],
    address: { street: 'College Road, Fatehpura', city: 'Fatehpura', pincode: '311002' },
    phone: '9876543211',
    email: 'priya@gmail.com',
    coverImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
    logo: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200',
    status: 'approved',
    rating: 4.5,
    totalRatings: 312,
    avgDeliveryTime: 25,
    deliveryFee: 40,
    minOrderAmount: 200,
    isOpen: true,
    gstNumber: 'GST987654321',
    fssaiNumber: 'FSSAI123456789',
    offers: [{ title: 'Buy 1 Get 1 Free', description: 'On all medium pizzas', discountPercent: 50, code: 'BOGO', isActive: true }]
  });

  const rest3 = await Restaurant.create({
    name: 'Biryani House',
    description: 'Hyderabadi Dum Biryani - slow cooked with finest spices',
    owner: owner1._id,
    category: ['Biryani', 'Mughlai'],
    cuisine: ['Mughlai', 'Hyderabadi'],
    address: { street: 'Station Road, Fatehpura', city: 'Fatehpura', pincode: '311003' },
    phone: '9876543212',
    email: 'biryani@gmail.com',
    coverImage: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800',
    logo: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200',
    status: 'approved',
    rating: 4.6,
    totalRatings: 528,
    avgDeliveryTime: 40,
    deliveryFee: 35,
    minOrderAmount: 250,
    isOpen: true,
    isPureVeg: false,
    gstNumber: 'GST111222333',
    fssaiNumber: 'FSSAI444555666',
    offers: []
  });

  // Update owners with restaurant
  await User.findByIdAndUpdate(owner1._id, { restaurant: rest1._id });
  await User.findByIdAndUpdate(owner2._id, { restaurant: rest2._id });

  // Menu items for Fatehpura Dhaba
  await MenuItem.insertMany([
    { restaurant: rest1._id, name: 'Dal Makhani', description: 'Creamy black dal slow cooked overnight', price: 180, category: 'Dal & Curry', isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400' },
    { restaurant: rest1._id, name: 'Butter Chicken', description: 'Tender chicken in rich tomato-butter gravy', price: 280, category: 'Non-Veg Mains', isVeg: false, isBestseller: true, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
    { restaurant: rest1._id, name: 'Paneer Tikka Masala', description: 'Grilled paneer cubes in spiced tomato gravy', price: 240, category: 'Veg Mains', isVeg: true, image: 'https://images.unsplash.com/photo-1631452180539-96aca7d48617?w=400' },
    { restaurant: rest1._id, name: 'Garlic Naan', description: 'Fresh naan with butter and garlic from tandoor', price: 50, category: 'Breads', isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1584301271088-35e5dbcf0c73?w=400' },
    { restaurant: rest1._id, name: 'Chicken Biryani', description: 'Aromatic basmati rice cooked with spiced chicken', price: 320, category: 'Rice & Biryani', isVeg: false, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
    { restaurant: rest1._id, name: 'Mango Lassi', description: 'Thick chilled mango yogurt drink', price: 80, category: 'Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1571197119738-6d8c7c31a4e3?w=400' },
  ]);

  // Menu items for Pizza Paradise
  await MenuItem.insertMany([
    { restaurant: rest2._id, name: 'Margherita Pizza', description: 'Classic tomato sauce, mozzarella, fresh basil', price: 299, category: 'Vegetarian Pizzas', isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' },
    { restaurant: rest2._id, name: 'BBQ Chicken Pizza', description: 'Smoky BBQ sauce, grilled chicken, onions', price: 399, discountedPrice: 349, category: 'Non-Veg Pizzas', isVeg: false, isBestseller: true, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
    { restaurant: rest2._id, name: 'Farmhouse Pizza', description: 'Capsicum, mushroom, onion, tomato', price: 329, category: 'Vegetarian Pizzas', isVeg: true, image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400' },
    { restaurant: rest2._id, name: 'Pasta Arrabiata', description: 'Penne in spicy tomato-garlic sauce', price: 199, category: 'Pasta', isVeg: true, image: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400' },
    { restaurant: rest2._id, name: 'Garlic Bread', description: 'Toasted bread with herb butter and garlic', price: 99, category: 'Starters', isVeg: true, isBestseller: true, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400' },
    { restaurant: rest2._id, name: 'Cold Coffee', description: 'Chilled coffee with milk and ice cream', price: 129, category: 'Beverages', isVeg: true, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  ]);

  // Menu items for Biryani House
  await MenuItem.insertMany([
    { restaurant: rest3._id, name: 'Chicken Dum Biryani', description: 'Slow-cooked Hyderabadi dum biryani with raita', price: 350, category: 'Biryani', isVeg: false, isBestseller: true, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400' },
    { restaurant: rest3._id, name: 'Veg Biryani', description: 'Fragrant rice with mixed vegetables and saffron', price: 250, category: 'Biryani', isVeg: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
    { restaurant: rest3._id, name: 'Mutton Biryani', description: 'Slow-cooked mutton with aromatic spices', price: 420, category: 'Biryani', isVeg: false, isBestseller: true, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400' },
    { restaurant: rest3._id, name: 'Chicken Tikka', description: 'Tandoor-grilled marinated chicken pieces', price: 280, category: 'Starters', isVeg: false, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400' },
    { restaurant: rest3._id, name: 'Shorba Soup', description: 'Spiced Mughlai broth with herbs', price: 120, category: 'Soups', isVeg: false, image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400' },
    { restaurant: rest3._id, name: 'Raita', description: 'Fresh yogurt with cucumber and spices', price: 60, category: 'Sides', isVeg: true, image: 'https://images.unsplash.com/photo-1571197119738-6d8c7c31a4e3?w=400' },
  ]);

  console.log('✅ Seed data inserted!');
  console.log('\n📋 Login Credentials:');
  console.log('Admin: admin@fastfatehpura.com / admin123');
  console.log('Owner 1: rajesh@gmail.com / owner123');
  console.log('Owner 2: priya@gmail.com / owner123');
  console.log('Customer: aman@gmail.com / customer123');
  process.exit(0);
}

seed().catch(err => { console.error('Seed error:', err); process.exit(1); });
