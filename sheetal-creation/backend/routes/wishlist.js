const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

router.use(protect);

/* GET /api/wishlist */
router.get('/', async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist', 'name price originalPrice images category rating');
    res.json({ success: true, wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/wishlist/toggle/:productId */
router.post('/toggle/:productId', async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const pid = req.params.productId;
    const idx = user.wishlist.indexOf(pid);
    if (idx > -1) { user.wishlist.splice(idx, 1); }
    else { user.wishlist.push(pid); }
    await user.save();
    res.json({ success: true, wishlisted: idx === -1, wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
