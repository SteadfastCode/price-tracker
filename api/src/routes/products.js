import { Router } from 'express';
import Product from '../models/Product.js';
import { checkAllProducts } from '../services/priceChecker.js';

const router = Router();

// GET /products — list all tracked products
router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// GET /products/:id — single product with full price history
router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

// POST /products — add a new tracked product
router.post('/', async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.status(201).json(product);
});

// PATCH /products/:id — update target price, alert settings, etc.
router.patch('/:id', async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

// DELETE /products/:id
router.delete('/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

// POST /products/check — manually trigger a price check
router.post('/check', async (req, res) => {
  await checkAllProducts();
  res.json({ ok: true });
});

export default router;
