const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const addressSchema = new mongoose.Schema({
  label:    { type: String, default: 'Home' },
  fullName: String,
  phone:    String,
  line1:    String,
  line2:    String,
  city:     String,
  state:    String,
  pincode:  String,
  isDefault:{ type: Boolean, default: false },
}, { _id: true });

const userSchema = new mongoose.Schema({
  name:      { type: String, required: [true, 'Name is required'], trim: true, maxlength: 80 },
  email:     { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Invalid email'] },
  phone:     { type: String, trim: true },
  password:  { type: String, required: [true, 'Password is required'], minlength: 8, select: false },
  role:      { type: String, enum: ['customer', 'admin'], default: 'customer' },
  avatar:    { type: String, default: '' },
  addresses: [addressSchema],
  wishlist:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  isVerified:{ type: Boolean, default: false },
  isActive:  { type: Boolean, default: true },
  lastLogin: Date,
  resetPasswordToken:   String,
  resetPasswordExpires: Date,
}, { timestamps: true });

/* Hash password before save */
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

/* Compare password */
userSchema.methods.comparePassword = async function(candidate) {
  return bcrypt.compare(candidate, this.password);
};

/* Remove password from JSON output */
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
