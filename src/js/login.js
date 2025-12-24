import { loginMock, getRole } from "./auth.js";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailEl = document.getElementById("email");
    if (!emailEl) return alert("Input email tidak ditemukan!");

    const email = emailEl.value.trim();
    if (!email) return alert("Email wajib diisi!");

    const ok = loginMock(email);
    if (!ok) return alert("Login gagal!");

    const role = getRole();

    if (role === "admin") {
      window.location.href = "./admin/dashboard.html";
    } else {
      window.location.href = "./index.html";
    }
  });
});
