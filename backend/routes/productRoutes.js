const express = require('express');
const Product = require('../models/Product');
const router  = express.Router();

// GET all with filters
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;
    let query = {};

    if (category) query.category = category;
    if (search)   query.name = { $regex: search, $options: 'i' };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(query);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Seed dummy products (run once)
router.post('/seed', async (req, res) => {
  try {
    await Product.deleteMany();
    const products = [
      { name: 'Banarasi Silk Kurta',    price: 2499, category: 'kurta',   sizes: ['S','M','L','XL'],    image: 'https://via.placeholder.com/300x400?text=Kurta',    description: 'Elegant silk kurta with gold embroidery.' },
      { name: 'Rajwadi Anarkali',        price: 3299, category: 'ethnic',  sizes: ['S','M','L'],         image: 'https://via.placeholder.com/300x400?text=Anarkali',  description: 'Flared anarkali with mirror work.' },
      { name: 'Kanjivaram Saree',        price: 8999, category: 'saree',   sizes: ['Free Size'],         image: 'https://via.placeholder.com/300x400?text=Saree',     description: 'Pure silk saree from Kanchipuram.' },
      { name: 'Linen Casual Shirt',      price: 1299, category: 'western', sizes: ['M','L','XL','XXL'],  image: 'https://via.placeholder.com/300x400?text=Shirt',     description: 'Breathable linen shirt for everyday wear.' },
      { name: 'Cotton Palazzo Set',      price: 1799, category: 'ethnic',  sizes: ['S','M','L','XL'],    image: 'https://via.placeholder.com/300x400?text=Palazzo',   description: 'Comfortable cotton palazzo with dupatta.' },
      { name: 'Embroidered Lehenga',     price: 5499, category: 'ethnic',  sizes: ['S','M','L'],         image: 'https://via.placeholder.com/300x400?text=Lehenga',   description: 'Festive lehenga with heavy embroidery.' },
      { name: 'Denim Jacket',            price: 2199, category: 'western', sizes: ['S','M','L','XL'],    image: 'https://via.placeholder.com/300x400?text=Jacket',    description: 'Classic blue denim jacket.' },
      { name: 'Printed Kurti',           price: 899,  category: 'kurta',   sizes: ['S','M','L','XL'],    image: 'https://via.placeholder.com/300x400?text=Kurti',     description: 'Daily wear printed cotton kurti.' },
    ];
    await Product.insertMany(products);
    res.json({ message: 'Products seeded successfully!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;