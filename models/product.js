const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0, validate: Number.isFinite },
  quantity: { type: Number, required: true, min: 0, validate: Number.isInteger },
  category: { type: String, required: true, trim: true }
}, { collection: 'product', versionKey: false });

module.exports = mongoose.model('Product', productSchema);
