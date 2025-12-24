// src/js/admin/users-store.js

const USERS_KEY = "users";

function safeParse(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
}

// ✅ init default (kalau belum ada)
export function initUsers() {
  const existing = safeParse(USERS_KEY, null);
  if (existing) return;

  const defaultUsers = [
    { id: 1, name: "Admin Demo", email: "admin@demo.com", role: "admin" },
    { id: 2, name: "Demo User", email: "user@demo.com", role: "user" }
  ];

  localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
}

// ✅ get all
export function getUsers() {
  return safeParse(USERS_KEY, []);
}

// ✅ save all
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ✅ generate next ID
export function getNextUserId() {
  const users = getUsers();
  const lastId = users.length ? Math.max(...users.map(u => u.id)) : 0;
  return lastId + 1;
}

// ✅ add user
export function addUser(user) {
  const users = getUsers();

  if (users.some(u => u.email === user.email)) {
    throw new Error("Email already exists!");
  }

  users.push(user);
  saveUsers(users);
}

// ✅ update user
export function updateUser(updated) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === updated.id);
  if (idx === -1) throw new Error("User not found");

  // prevent duplicate email
  if (users.some(u => u.email === updated.email && u.id !== updated.id)) {
    throw new Error("Email already exists!");
  }

  users[idx] = updated;
  saveUsers(users);
}

// ✅ delete user
export function deleteUser(id) {
  let users = getUsers();

  const target = users.find(u => u.id === id);
  if (!target) throw new Error("User not found");

  // ✅ jangan hapus admin terakhir
  if (target.role === "admin") {
    const totalAdmin = users.filter(u => u.role === "admin").length;
    if (totalAdmin <= 1) {
      throw new Error("Cannot delete the last admin!");
    }
  }

  users = users.filter(u => u.id !== id);
  saveUsers(users);
}

// ✅ get admins only
export function getAdmins() {
  return getUsers().filter(u => u.role === "admin");
}
