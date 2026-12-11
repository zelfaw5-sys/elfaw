const Product = require('../models/product');
const Category = require('../models/category');

const fields = ['name', 'description', 'price', 'quantity', 'category'];

function getProductData(body) {
  const data = {};
  for (const field of fields) {
    const value = body?.[field];
    const expectedType = ['price', 'quantity'].includes(field) ? 'number' : 'string';
    if (typeof value !== expectedType) {
      const error = new Error(`${field} must be a ${expectedType}.`);
      error.status = 400;
      throw error;
    }
    data[field] = typeof value === 'string' ? value.trim() : value;
  }
  return data;
}

async function validateCategory(category) {
  if (!(await Category.exists({ name: category }))) {
    const error = new Error('Select a category from the categories collection.');
    error.status = 400;
    throw error;
  }
}

function listProducts() {
  return Product.find().sort({ name: 1, _id: 1 }).lean();
}

async function list(req, res) {
  res.json(await listProducts());
}

async function page(req, res) {
  res.render('products', { products: await listProducts() });
}

async function findProduct(req, res, next) {
  if (!/^[a-f0-9]{24}$/i.test(req.params.id)) {
    return res.status(400).json({ message: 'Invalid product ID.' });
  }

  req.product = await Product.findById(req.params.id);

  if (!req.product) {
    return res.status(404).json({ message: 'Product not found.' });
  }
  next();
}

function get(req, res) {
  res.json(req.product);
}

async function create(req, res) {
  const data = getProductData(req.body);
  await validateCategory(data.category);
  const product = await Product.create(data);
  res.location('/api/products/' + product.id).status(201).json(product);
}

async function update(req, res) {
  const data = getProductData(req.body);
  await validateCategory(data.category);
  const product = await Product.findOneAndUpdate(
    { _id: req.product.id }, data, { new: true, runValidators: true }
  );
  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }
  res.json(product);
}

async function remove(req, res) {
  const result = await Product.deleteOne({ _id: req.product.id });
  if (!result.deletedCount) {
    return res.status(404).json({ message: 'Product not found.' });
  }
  res.status(204).end();
}

module.exports = { list, page, findProduct, get, create, update, remove };
