const express = require('express');
const cors = require('cors');
const path = require('path');
const { connect } = require('./config/database');
const products = require('./controllers/products');
const productRoutes = require('./routes/products');

const app = express();
const host = process.env.HOST || '127.0.0.1';
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => res.json({ message: 'Welcome to the Marketplace application.' }));
app.get('/products', (req, res, next) => products.page(req, res).catch(next));
app.use('/api/products', productRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

app.use((error, req, res, next) => {
  const status = error.status || (error.name === 'ValidationError' ? 400 : 500);
  if (status >= 500) {
    console.error(error);
  }
  res.status(status).json({
    message: status >= 500 ? 'An unexpected server error occurred.' : error.message
  });
});

connect().then(() => {
  app.listen(port, host, () => console.log(`Marketplace is running at http://${host}:${port}`));
}).catch((error) => {
  console.error('Could not start Marketplace:', error.message);
  process.exitCode = 1;
});
