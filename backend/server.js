const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Hardcoded ZIP pricing rules
const zipPrices = {
  '75028': 1499,
  '10001': 1699,
  '90210': 1799,
};

const DEFAULT_PRICE = 1599;

app.get('/price', (req, res) => {
  const { zip, product_id } = req.query;

  if (!zip) {
    return res.status(400).json({ error: 'ZIP code is required' });
  }

  const price = zipPrices[zip.trim()] ?? DEFAULT_PRICE;

  return res.json({
    zip,
    product_id: product_id || 'unknown',
    price,
    currency: 'USD',
    formatted: `$${price.toLocaleString()}`,
  });
});

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`ZIP pricing backend running on http://localhost:${PORT}`);
});
