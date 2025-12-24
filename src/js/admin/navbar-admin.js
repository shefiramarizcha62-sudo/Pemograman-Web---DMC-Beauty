import { logout } from "../auth.js";


document.addEventListener("DOMContentLoaded", () => {
  // kalau header-admin.html belum keload, delegation tetap aman
  document.addEventListener("click", (e) => {

    // ✅ LOGOUT
    if (e.target.closest("#logoutBtn")) {
      logout();
      alert("Logout successful 👋");

      // admin pages ada di /html/admin/, jadi balik ke /html/index.html
      window.location.href = "../index.html";
      return;
    }

    // ✅ (optional) Toggle menu admin dropdown kalau ada
    if (e.target.closest("#adminMenuBtn")) {
      document.getElementById("adminMenu")?.classList.toggle("hidden");
      return;
    }

    // klik luar -> tutup dropdown
    if (!e.target.closest("#adminMenu")) {
      document.getElementById("adminMenu")?.classList.add("hidden");
    }
  });
});
