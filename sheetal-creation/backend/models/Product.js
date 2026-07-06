const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:    { type: String, required: true },
  rating:  { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, maxlength: 500 },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name:         { type: String, required: [true, 'Product name required'], trim: true, maxlength: 120 },
  slug:         { type: String, unique: true, lowercase: true },
  category:     { type: String, required: true, enum: ['kurtis','salwar-kameez','sarees','blouses','lehenga','anarkali','palazzo','sharara','dupatta','nightwear','coord-sets','churidar','dhoti-style','fusion-wear','bridal'] },
  description:  { type: String, maxlength: 1000, default: '' },
  price:        { type: Number, required: true, min: 0 },
  originalPrice:{ type: Number, required: true, min: 0 },
  images:       [{ type: String }],
  colors: [{
    name:  String,
    hex:   String,
  }],
  sizes:        [{ type: String, enum: ['XS','S','M','L','XL','XXL','3XL','4XL','Custom'] }],
  style:        { type: String },
  fabric:       { type: String },
  occasion:     { type: String, enum: ['Casual','Office','Party','Festive','Wedding','Bridal'] },
  stock:        { type: Number, default: 50, min: 0 },
  isNew:        { type: Boolean, default: false },
  isBestseller: { type: Boolean, default: false },
  isActive:     { type: Boolean, default: true },
  reviews:      [reviewSchema],
  rating:       { type: Number, default: 0 },
  reviewCount:  { type: Number, default: 0 },
  tags:         [String],
}, { timestamps: true });

/* Auto-slug from name */
productSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now();
  }
  next();
});

/* Update rating avg on review add */
productSchema.methods.updateRating = function() {
  if (!this.reviews.length) { this.rating = 0; this.reviewCount = 0; return; }
  this.rating = +(this.reviews.reduce((s, r) => s + r.rating, 0) / this.reviews.length).toFixed(1);
  this.reviewCount = this.reviews.length;
};

/* Virtual: discount % */
productSchema.virtual('discount').get(function() {
  return Math.round((1 - this.price / this.originalPrice) * 100);
});

productSchema.set('toJSON', { virtuals: true });

/* Indexes for fast filtering */
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ rating: -1 });
productSchema.index({ isNew: 1 });
productSchema.index({ isBestseller: 1 });
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);
