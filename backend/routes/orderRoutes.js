const express = require('express');
const Order   = require('../models/Order');
const auth    = require('../middleware/authMiddleware');
const router  = express.Router();

// Place order
router.post('/', auth, async (req, res) => {
  try {
    const { items, totalAmount, address } = req.body;
    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount,
      address,
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my orders
router.get('/myorders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;