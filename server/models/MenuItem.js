const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true },
  discountedPrice: { type: Number, default: null },
  category: { type: String, required: true },
  image: { type: String, default: '' },
  isVeg: { type: Boolean, default: true },
  isAvailable: { type: Boolean, default: true },
  isBestseller: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  customizations: [{
    title: String,
    required: { type: Boolean, default: false },
    options: [{
      name: String,
      extraPrice: { type: Number, default: 0 }
    }]
  }],
  allergens: [{ type: String }],
  preparationTime: { type: Number, default: 15 },
  calories: { type: Number },
  rating: { type: Number, default: 0 },
  totalRatings: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);
