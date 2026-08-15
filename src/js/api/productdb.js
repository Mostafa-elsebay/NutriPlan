// ============================================================
// Product API
// ============================================================
const API_URL = "https://nutriplan-api.vercel.app/api/products";

// ============================================================
// Search
// ============================================================
export async function searchProducts(product) {
  const response = await fetch(
    `${API_URL}/search?q=${encodeURIComponent(product)}&page=1&limit=24`,
  );
  const data = await response.json();
  return data;
}

// ============================================================
// barcode
// ============================================================
export async function getProductByBarcode(barcode) {
  const response = await fetch(
    `${API_URL}/barcode/${encodeURIComponent(barcode)}`,
  );
  const data = await response.json();
  return data;
}

// ============================================================
// Categories / Snacks - Beef - any
// ============================================================
export async function getProductsByCategory(category) {
  const response = await fetch(
    `${API_URL}/category/${encodeURIComponent(category)}`,
  );
  const data = await response.json();
  return data;
}

// ============================================================
// Categories
// ============================================================
export async function getProductCategories() {
  const response = await fetch(`${API_URL}/categories`);
  const data = await response.json();
  return data;
}
