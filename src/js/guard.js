import { isLoggedIn, getRole } from "./auth.js";

// ✅ Untuk semua halaman yang butuh login
export function requireAuth(redirectTo = "./login.html") {
  if (!isLoggedIn()) {
    alert("Silakan login dulu!");
    window.location.href = redirectTo;
  }
}

// ✅ Untuk halaman admin saja
export function requireAdmin() {
  // admin pages ada di /html/admin/
  requireAuth("../login.html");

  const role = getRole();
  if (role !== "admin") {
    alert("Akses ditolak! Halaman khusus admin.");
    window.location.href = "../index.html";
  }
}

// ✅ Kalau kamu masih mau pakai nama protectPage, kita bikin alias
export function protectPage() {
  requireAuth("./login.html");
}
