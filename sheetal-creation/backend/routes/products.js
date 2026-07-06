const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

/* GET /api/products — list with filtering, sorting, pagination */
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, sizes, fabrics, occasions, styles, isNew, isBestseller, sort, page = 1, limit = 12, search, rating } = req.query;

    const filter = { isActive: true };
    if (category && category !== 'all') filter.category = category;
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
    if (sizes) filter.sizes = { $in: sizes.split(',') };
    if (fabrics) filter.fabric = { $in: fabrics.split(',') };
    if (occasions) filter.occasion = { $in: occasions.split(',') };
    if (styles) filter.style = { $in: styles.split(',') };
    if (isNew === 'true') filter.isNew = true;
    if (isBestseller === 'true') filter.isBestseller = true;
    if (rating) filter.rating = { $gte: Number(rating) };
    if (search) filter.$text = { $search: search };

    const sortMap = {
      'price-low':  { price: 1 },
      'price-high': { price: -1 },
      newest:       { createdAt: -1 },
      rating:       { rating: -1 },
      discount:     { discount: -1 },
      featured:     { isBestseller: -1, rating: -1 },
    };
    const sortObj = sortMap[sort] || { isBestseller: -1, rating: -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({ success: true, total, page: Number(page), pages: Math.ceil(total / Number(limit)), products });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/products/:id */
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('reviews.user', 'name avatar');
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/products — admin create */
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* PATCH /api/products/:id — admin update */
router.patch('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

/* DELETE /api/products/:id — admin */
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Product deactivated' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* POST /api/products/:id/reviews */
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ success: false, message: 'Rating must be 1-5' });

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });

    const already = product.reviews.find(r => r.user.toString() === req.user._id.toString());
    if (already) return res.status(400).json({ success: false, message: 'You already reviewed this product' });

    product.reviews.push({ user: req.user._id, name: req.user.name, rating, comment });
    product.updateRating();
    await product.save();
    res.status(201).json({ success: true, message: 'Review added', rating: product.rating, reviewCount: product.reviewCount });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

/* GET /api/products/category/stats — count per category */
router.get('/meta/categories', async (req, res) => {
  try {
    const stats = await Product.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$category', count: { $sum: 1 }, avgPrice: { $avg: '$price' } } },
      { $sort: { count: -1 } }
    ]);
    res.json({ success: true, stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
