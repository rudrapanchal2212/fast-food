const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: [{ type: String }],
  cuisine: [{ type: String }],
  address: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, required: true },
    lat: Number,
    lng: Number
  },
  phone: { type: String },
  email: { type: String },
  logo: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  images: [{ type: String }],
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'suspended'],
    default: 'pending'
  },
  adminNote: { type: String, default: '' },
  isOpen: { type: Boolean, default: true },
  openingTime: { type: String, default: '09:00' },
  closingTime: { type: String, default: '22:00' },
  avgDeliveryTime: { type: Number, default: 30 },
  minOrderAmount: { type: Number, default: 100 },
  deliveryFee: { type: Number, default: 40 },
  rating: { type: Number, default: 0 },
  totalRatings: { type: Number, default: 0 },
  totalOrders: { type: Number, default: 0 },
  totalRevenue: { type: Number, default: 0 },
  offers: [{
    title: String,
    description: String,
    discountPercent: Number,
    minOrderAmount: Number,
    code: String,
    isActive: { type: Boolean, default: true }
  }],
  tags: [{ type: String }],
  isPureVeg: { type: Boolean, default: false },
  staff: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', restaurantSchema);
