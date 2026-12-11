const express = require('express');
const products = require('../controllers/products');

const router = express.Router();

router.param('id', (req, res, next) => {
  products.findProduct(req, res, next).catch(next);
});
router.get('/', (req, res, next) => products.list(req, res).catch(next));
router.post('/', (req, res, next) => products.create(req, res).catch(next));
router.get('/:id', products.get);
router.put('/:id', (req, res, next) => products.update(req, res).catch(next));
router.delete('/:id', (req, res, next) => products.remove(req, res).catch(next));

module.exports = router;
