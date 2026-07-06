const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

/* All cart routes require auth */
router.use(protect);

/* GET /api/cart */
router.get('/', async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name price originalPrice images category stock');
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/cart/add */
router.post('/add', async (req, res) => {
  try {
    const { productId, selectedSize, selectedColor, quantity = 1, customization } = req.body;
    const product = await Product.findById(productId);
    if (!product || !product.isActive) return res.status(404).json({ success: false, message: 'Product not found' });
    if (product.stock < 1) return res.status(400).json({ success: false, message: 'Product out of stock' });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = new Cart({ user: req.user._id, items: [] });

    const existing = cart.items.find(i =>
      i.product.toString() === productId && i.selectedSize === selectedSize && i.selectedColor === selectedColor
    );
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, 10);
    } else {
      cart.items.push({
        product: productId,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        category: product.category,
        selectedSize: selectedSize || 'M',
        selectedColor: selectedColor || product.colors?.[0]?.hex || '#8B1A4A',
        quantity,
        customization: customization || {},
      });
    }
    await cart.save();
    res.json({ success: true, message: 'Added to cart', cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* PATCH /api/cart/item/:itemId — update qty */
router.patch('/item/:itemId', async (req, res) => {
  try {
    const { quantity, selectedSize, customization } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found in cart' });

    if (quantity !== undefined) {
      if (quantity <= 0) { item.deleteOne(); }
      else { item.quantity = Math.min(quantity, 10); }
    }
    if (selectedSize) item.selectedSize = selectedSize;
    if (customization) item.customization = { ...item.customization, ...customization };

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* DELETE /api/cart/item/:itemId */
router.delete('/item/:itemId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });
    const item = cart.items.id(req.params.itemId);
    if (item) item.deleteOne();
    await cart.save();
    res.json({ success: true, message: 'Item removed', cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* DELETE /api/cart/clear */
router.delete('/clear', async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (cart) { cart.items = []; await cart.save(); }
    res.json({ success: true, message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* PATCH /api/cart/select — toggle selection */
router.patch('/select', async (req, res) => {
  try {
    const { itemId, selected } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });
    if (itemId === 'all') { cart.items.forEach(i => { i.selected = selected; }); }
    else {
      const item = cart.items.id(itemId);
      if (item) item.selected = selected;
    }
    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/cart/validate-coupon */
router.post('/validate-coupon', async (req, res) => {
  const COUPONS = {
    SHEETAL10:  { type: 'percent', value: 10, minOrder: 0 },
    FIRST20:    { type: 'percent', value: 20, minOrder: 500 },
    FESTIVAL30: { type: 'percent', value: 30, minOrder: 1000 },
    FLAT500:    { type: 'flat',    value: 500, minOrder: 2000 },
    WELCOME:    { type: 'percent', value: 15, minOrder: 0 },
  };
  const { code, subtotal } = req.body;
  const coupon = COUPONS[code?.toUpperCase()];
  if (!coupon) return res.status(400).json({ success: false, message: 'Invalid coupon code' });
  if (subtotal < coupon.minOrder) return res.status(400).json({ success: false, message: `Min order ₹${coupon.minOrder} required for this coupon` });
  const discount = coupon.type === 'percent' ? Math.round(subtotal * coupon.value / 100) : Math.min(coupon.value, subtotal);
  res.json({ success: true, coupon: { code: code.toUpperCase(), ...coupon }, discount, message: `Coupon applied! You save ₹${discount}` });
});

module.exports = router;
