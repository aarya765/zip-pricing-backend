# Shopify ZIP Code–Based Product Pricing

A working demo where customers enter a ZIP code on a product page and see location-based pricing.

---

## Architecture

```
Customer (Shopify storefront)
    → enters ZIP code
    → Liquid block sends fetch() to backend
    → Node.js/Express API returns price
    → Price displayed on page
```

---

## ZIP Code Test Data

| ZIP Code | Price |
|----------|-------|
| 75028    | $1,499 |
| 10001    | $1,699 |
| 90210    | $1,799 |
| any other | $1,599 (default) |

---

## Step 1: Set Up the Backend

### Option A — Run Locally (for testing)
```bash
cd backend
npm install
npm start
# Runs on http://localhost:3000
```

Test it:
```
http://localhost:3000/price?zip=10001
```

### Option B — Deploy Free to Railway (recommended for Shopify)
1. Go to https://railway.app and sign up free
2. Click "New Project" → "Deploy from GitHub repo" (or drag the backend folder)
3. Set start command: `node server.js`
4. Copy your public URL e.g. `https://zip-pricing.up.railway.app`

> Shopify requires HTTPS so you need a deployed URL, not localhost.

---

## Step 2: Create Your Shopify Dev Store

1. Go to https://partners.shopify.com → Stores → Add store
2. Choose **Development store**
3. Add a sample product (any name/price)

---

## Step 3: Add the ZIP Widget to Your Store

### Easiest method — Paste into theme directly:

1. In your Shopify admin go to **Online Store → Themes → Customize**
2. Open a product page template
3. Click **Add block** or **Add section**
4. Choose **Custom liquid** (available in all free themes)
5. Paste the contents of `shopify-extension/extensions/zip-pricing/blocks/zip-pricing.liquid`
6. Replace `{{ block.settings.backend_url }}` with your actual backend URL string

### OR use as a Theme App Extension (advanced):
```bash
cd shopify-extension
npm install -g @shopify/cli
shopify auth login
shopify app dev
```

---

## Step 4: Test the Flow

1. Open your product page
2. Enter ZIP `75028` → should show **$1,499**
3. Enter ZIP `10001` → should show **$1,699**
4. Enter ZIP `90210` → should show **$1,799**
5. Enter any other ZIP → should show **$1,599**

---

## API Reference

### GET /price
**Query params:**
- `zip` (required) — ZIP code string
- `product_id` (optional) — Shopify product ID

**Response:**
```json
{
  "zip": "10001",
  "product_id": "123456789",
  "price": 1699,
  "currency": "USD",
  "formatted": "$1,699"
}
```

### GET /health
Returns `{ "status": "ok" }` — use to verify backend is live.

---

## Extending This

- Add a database (PostgreSQL/MongoDB) to store ZIP→price rules dynamically
- Add an admin UI to manage ZIP pricing rules
- Integrate with Shopify's real pricing API to update variant prices
- Add postcode support for UK/international
