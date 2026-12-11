const mongoose = require('mongoose');
const { connect } = require('../config/database');
const Product = require('../models/product');
const Category = require('../models/category');

const categories = ['Men', 'Women', 'teens'];
const products = [
  { name: 'Classic Oxford Shirt', description: 'A lightweight cotton shirt with a button-down collar.', price: 39.90, quantity: 18, category: 'Men' },
  { name: 'Linen Midi Dress', description: 'A sleeveless linen-blend dress with two side pockets.', price: 54.50, quantity: 12, category: 'Women' },
  { name: 'Everyday Zip Hoodie', description: 'A soft fleece hoodie with a full-length zipper.', price: 32.00, quantity: 24, category: 'teens' }
];

async function seed() {
  try {
    await connect();
    await Category.init();
    for (const name of categories) {
      await Category.updateOne({ name }, { $setOnInsert: { name } }, { upsert: true });
    }
    for (const product of products) {
      await Product.updateOne({ name: product.name }, { $setOnInsert: product }, { upsert: true, runValidators: true });
    }
    console.log('Marketplace seed data is ready.');
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
