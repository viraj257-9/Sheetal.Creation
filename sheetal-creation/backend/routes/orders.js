const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect);

/* POST /api/orders — place order */
router.post('/', async (req, res) => {
  try {
    const { items, address, pricing, payment, notes } = req.body;
    if (!items?.length) return res.status(400).json({ success: false, message: 'No items in order' });
    if (!address?.fullName) return res.status(400).json({ success: false, message: 'Delivery address required' });

    const order = await Order.create({
      user: req.user._id,
      items,
      address,
      pricing,
      payment: { method: payment?.method || 'cod', status: payment?.method === 'cod' ? 'pending' : 'pending' },
      notes,
      statusHistory: [{ status: 'placed', note: 'Order placed successfully' }],
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    // Clear selected items from DB cart
    if (req.user) {
      const cart = await Cart.findOne({ user: req.user._id });
      if (cart) {
        const itemIds = items.map(i => i._id?.toString());
        cart.items = cart.items.filter(i => !i.selected);
        await cart.save();
      }
    }

    res.status(201).json({ success: true, message: 'Order placed!', order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/orders — my orders */
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    const orders = await Order.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    const total = await Order.countDocuments(filter);
    res.json({ success: true, total, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/orders/:id */
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* PATCH /api/orders/:id/cancel — customer cancel */
router.patch('/:id/cancel', async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    if (!['placed','confirmed'].includes(order.status)) return res.status(400).json({ success: false, message: 'Order cannot be cancelled at this stage' });

    order.status = 'cancelled';
    order.statusHistory.push({ status: 'cancelled', note: req.body.reason || 'Cancelled by customer' });
    await order.save();
    res.json({ success: true, message: 'Order cancelled', order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* ---- ADMIN ROUTES ---- */

/* GET /api/orders/admin/all */
router.get('/admin/all', adminOnly, async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const filter = status ? { status } : {};
    const orders = await Order.find(filter).populate('user', 'name email phone').sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    const total = await Order.countDocuments(filter);
    res.json({ success: true, total, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* PATCH /api/orders/:id/status — admin update status */
router.patch('/:id/status', adminOnly, async (req, res) => {
  try {
    const { status, note } = req.body;
    const validStatuses = ['placed','confirmed','processing','shipped','out_for_delivery','delivered','cancelled','returned'];
    if (!validStatuses.includes(status)) return res.status(400).json({ success: false, message: 'Invalid status' });

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    order.status = status;
    order.statusHistory.push({ status, note: note || `Status updated to ${status}` });
    if (status === 'delivered') order.deliveredAt = new Date();
    await order.save();
    res.json({ success: true, message: 'Order status updated', order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/orders/admin/stats */
router.get('/admin/stats', adminOnly, async (req, res) => {
  try {
    const stats = await Order.aggregate([
      { $group: {
        _id: '$status',
        count: { $sum: 1 },
        revenue: { $sum: '$pricing.total' },
      }},
    ]);
    const totalRevenue = await Order.aggregate([
      { $match: { status: { $in: ['confirmed','processing','shipped','delivered'] } } },
      { $group: { _id: null, total: { $sum: '$pricing.total' } } },
    ]);
    res.json({ success: true, stats, totalRevenue: totalRevenue[0]?.total || 0 });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
