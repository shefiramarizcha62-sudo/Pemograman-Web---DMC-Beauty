// src/js/navbar-shop.js
import { hasSession, logout } from "./auth.js";
import { updateCartBadge } from "./cart.js";

function profileMenuHTML() {
  return hasSession()
    ? `
      <a href="../html/profile.html" class="block px-4 py-2 rounded hover:bg-pink-50">
        My Profile
      </a>
      <button id="logoutBtn" class="w-full text-left px-4 py-2 rounded text-red-600 hover:bg-red-50">
        Logout
      </button>
    `
    : `
      <a href="../html/login.html" class="block px-4 py-2 rounded hover:bg-pink-50">
        Sign In
      </a>
      <a href="../html/register.html" class="block px-4 py-2 rounded hover:bg-pink-50">
        Sign Up
      </a>
    `;
}

document.addEventListener("DOMContentLoaded", async () => {
  const headerContainer = document.getElementById("header-shop");
  if (headerContainer) {
    const res = await fetch("../partials/header-shop.html");
    const html = await res.text();
    headerContainer.innerHTML = html;
  }

  // ✅ Setelah header ada → pasang menu sesuai login
  const profileMenu = document.getElementById("profileMenu");
  if (profileMenu) profileMenu.innerHTML = profileMenuHTML();

  // ✅ Update cart badge
  if (hasSession()) {
    updateCartBadge();
  } else {
    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = "0";
  }

  // ✅ Profile dropdown toggle
  const profileBtn = document.getElementById("profileBtn");
  profileBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    profileMenu?.classList.toggle("hidden");
  });

  // ✅ Logout pakai delegation karena button dibuat dinamis
  document.addEventListener("click", (e) => {
    if (e.target.id === "logoutBtn") {
      logout();
      window.location.href = "../html/login.html";
    }
  });

  // close menu klik luar
  document.addEventListener("click", () => {
    profileMenu?.classList.add("hidden");
  });

  // search input tetap
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      document.dispatchEvent(
        new CustomEvent("shop-search", { detail: searchInput.value })
      );
    });
  }
});
