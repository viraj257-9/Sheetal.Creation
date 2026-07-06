const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product:       { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:          String,
  price:         Number,
  originalPrice: Number,
  category:      String,
  selectedSize:  { type: String, default: 'M' },
  selectedColor: String,
  quantity:      { type: Number, default: 1, min: 1, max: 10 },
  customization: {
    fabric: String,
    notes:  String,
  },
  selected:  { type: Boolean, default: true },
  addedAt:   { type: Date, default: Date.now },
}, { _id: true });

const cartSchema = new mongoose.Schema({
  user:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [cartItemSchema],
  couponCode:    { type: String, default: null },
  lastUpdated:   { type: Date, default: Date.now },
}, { timestamps: true });

/* Update lastUpdated on save */
cartSchema.pre('save', function(next) {
  this.lastUpdated = new Date();
  next();
});

/* Virtuals */
cartSchema.virtual('totalItems').get(function() {
  return this.items.reduce((s, i) => s + i.quantity, 0);
});
cartSchema.virtual('subtotal').get(function() {
  return this.items.reduce((s, i) => s + i.price * i.quantity, 0);
});

cartSchema.set('toJSON', { virtuals: true });
cartSchema.index({ user: 1 });

module.exports = mongoose.model('Cart', cartSchema);
