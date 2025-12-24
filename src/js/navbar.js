// src/js/navbar.js
import { hasSession, logout, getRole } from "./auth.js";

function profileMenuHTML() {
  // ✅ kalau belum login
  if (!hasSession()) {
    return `
      <a href="login.html" class="block px-4 py-2 rounded hover:bg-pink-50">
        Sign In
      </a>
      <a href="register.html" class="block px-4 py-2 rounded hover:bg-pink-50">
        Sign Up
      </a>
    `;
  }

  // ✅ kalau sudah login
  const role = getRole();
  const adminLink =
    role === "admin"
      ? `
        <a href="admin/dashboard.html" class="block px-4 py-2 rounded hover:bg-pink-50 text-pink-600 font-semibold">
          Admin Dashboard
        </a>
      `
      : "";

  return `
      <a href="profile.html" class="block px-4 py-2 rounded hover:bg-pink-50">
        My Profile
      </a>

      ${adminLink}

      <button
        id="logoutBtn"
        class="w-full text-left px-4 py-2 rounded text-red-600 hover:bg-red-50">
        Logout
      </button>
    `;
}

document.addEventListener("click", (e) => {
  // ✅ LOGOUT
  if (e.target.id === "logoutBtn") {
    logout();
    alert("Logout successful 👋");

    // ✅ setelah logout balik ke index (landing)
    window.location.href = "index.html";
    return;
  }

  // ✅ DESKTOP PROFILE BUTTON
  if (e.target.closest("#profileBtn")) {
    e.stopPropagation();
    const menu = document.getElementById("profileMenu");
    if (menu) {
      menu.innerHTML = profileMenuHTML();
      menu.classList.toggle("hidden");
    }
    return;
  }

  // ✅ MOBILE PROFILE BUTTON
  if (e.target.closest("#mobileProfileBtn")) {
    const content = document.getElementById("profilePopupContent");
    if (content) {
      content.innerHTML = profileMenuHTML();
      content.classList.toggle("hidden");
    }
    return;
  }

  // ✅ CLICK DI DALAM MENU → JANGAN TUTUP
  if (e.target.closest("#profileMenu")) return;
  if (e.target.closest("#profilePopupContent")) return;

  // ✅ CLOSE MENU jika klik luar
  document.getElementById("profileMenu")?.classList.add("hidden");
  document.getElementById("profilePopupContent")?.classList.add("hidden");

  // ✅ HAMBURGER MENU
  if (e.target.closest("#menuBtn")) {
    document.getElementById("mobileMenu")?.classList.toggle("hidden");
    return;
  }
});
