const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product:       { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:          { type: String, required: true },
  category:      String,
  price:         { type: Number, required: true },
  originalPrice: Number,
  quantity:      { type: Number, required: true, min: 1 },
  selectedSize:  String,
  selectedColor: String,
  customization: {
    fabric:    String,
    notes:     String,
    measurements: mongoose.Schema.Types.Mixed,
  },
  image: String,
}, { _id: false });

const addressSchema = new mongoose.Schema({
  fullName: String,
  phone:    String,
  line1:    String,
  line2:    String,
  city:     String,
  state:    String,
  pincode:  String,
}, { _id: false });

const orderSchema = new mongoose.Schema({
  orderId:    { type: String, unique: true },
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items:      [orderItemSchema],
  address:    { type: addressSchema, required: true },
  pricing: {
    subtotal:       { type: Number, required: true },
    discount:       { type: Number, default: 0 },
    couponCode:     String,
    couponDiscount: { type: Number, default: 0 },
    deliveryCharge: { type: Number, default: 0 },
    total:          { type: Number, required: true },
  },
  payment: {
    method:        { type: String, enum: ['upi','card','cod','netbanking'], required: true },
    status:        { type: String, enum: ['pending','paid','failed','refunded'], default: 'pending' },
    transactionId: String,
    paidAt:        Date,
  },
  status: {
    type: String,
    enum: ['placed','confirmed','processing','shipped','out_for_delivery','delivered','cancelled','returned'],
    default: 'placed',
  },
  statusHistory: [{
    status: String,
    note:   String,
    updatedAt: { type: Date, default: Date.now },
  }],
  estimatedDelivery: Date,
  deliveredAt: Date,
  notes:       String,
}, { timestamps: true });

/* Auto-generate order ID */
orderSchema.pre('save', async function(next) {
  if (!this.orderId) {
    this.orderId = 'SC-' + Date.now().toString().slice(-8);
  }
  next();
});

/* Indexes */
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderId: 1 });
orderSchema.index({ status: 1 });

module.exports = mongoose.model('Order', orderSchema);
