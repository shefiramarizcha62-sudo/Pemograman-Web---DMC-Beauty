// src/js/admin/products-store.js

const KEY = "products";

export function getProducts() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function saveProducts(products) {
  localStorage.setItem(KEY, JSON.stringify(products));
}

export function getProductById(id) {
  const products = getProducts();
  return products.find(p => String(p.id) === String(id));
}

export function getNextProductId() {
  const products = getProducts();
  if (!products.length) return 1;

  const maxId = Math.max(...products.map(p => Number(p.id) || 0));
  return maxId + 1;
}

export function addProduct(product) {
  const products = getProducts();
  products.push(product);
  saveProducts(products);
}

export function updateProduct(id, updated) {
  const products = getProducts();
  const idx = products.findIndex(p => String(p.id) === String(id));
  if (idx === -1) return false;
  products[idx] = { ...products[idx], ...updated };
  saveProducts(products);
  return true;
}

export function deleteProduct(id) {
  let products = getProducts();
  products = products.filter(p => String(p.id) !== String(id));
  saveProducts(products);
}
