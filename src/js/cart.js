// src/js/cart.js
const CART_KEY = "cartItems";

export function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(product) {
  const cart = getCart();

  const incomingQty = product.quantity || 1; // 🔥 TERIMA DARI DETAIL

  const existing = cart.find(item => item.code === product.code);

  if (existing) {
    // ✅ kalau sudah ada, TAMBAH qty
    existing.qty += incomingQty;
  } else {
    // ✅ kalau baru, PAKAI qty dari detail
    cart.push({
      ...product,
      qty: incomingQty,
      selected: true,
    });
  }

  saveCart(cart);
  updateCartBadge();
}


export function removeFromCart(code) {
  const cart = getCart().filter(item => item.code !== code);
  saveCart(cart);
  updateCartBadge(); // ✅ WAJIB
}

export function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

export function getCartCount() {
  return getCart().reduce((sum, item) => sum + (item.qty || 0), 0);
}

export function updateCartBadge() {
  const badge = document.getElementById("cartCount");
  if (!badge) return;

  const count = getCartCount();

  if (count === 0) {
    badge.textContent = "0";
    badge.classList.add("hidden");
  } else {
    badge.textContent = count;
    badge.classList.remove("hidden");
  }
}
