export function registerMock() {
  localStorage.setItem("registered", "true");
}
console.log("✅ AUTH.JS YANG INI KELOAD");

export function loginMock(email) {
  if (!email) return false;  // ⬅️ cegah default demo
  const cleanEmail = email.trim().toLowerCase();


  localStorage.setItem("isLoggedIn", "true");

  // ✅ ROLE DITENTUKAN DARI EMAIL (MOCK)
  const role = cleanEmail.includes("admin") ? "admin" : "user";

  localStorage.setItem("role", role);

  // ✅ SIMPAN ACTIVE USER
  localStorage.setItem("activeUser", cleanEmail);

  localStorage.setItem("token", "dummy-token");
  localStorage.setItem(
    "user",
    JSON.stringify({
      email: cleanEmail,
      role,
      name: role === "admin" ? "Admin Demo" : "Demo User",
    })
  );

  // ✅ Buat profile default pertama kali user login (kalau belum ada)
  const profileKey = `user_profile_${cleanEmail}`;
  if (!localStorage.getItem(profileKey)) {
    localStorage.setItem(profileKey, JSON.stringify({
      full_name: role === "admin" ? "Admin Demo" : "Demo User",
      email: cleanEmail,
      phone: "-",
      address: "-",
      photo: "https://via.placeholder.com/160"
    }));
  }

  localStorage.setItem("loginSuccess", "true");
  return true;
}

export function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("role");
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("activeUser"); // ✅ penting
  localStorage.removeItem("cartItems");

  localStorage.setItem("logoutSuccess", "true");
}

export function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

export function getRole() {
  return localStorage.getItem("role");
}

export function getUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function getActiveUser() {
  return localStorage.getItem("activeUser");
}

export function hasSession() {
  return (
    localStorage.getItem("isLoggedIn") === "true" &&
    !!localStorage.getItem("activeUser") &&
    !!localStorage.getItem("token")
  );
}

