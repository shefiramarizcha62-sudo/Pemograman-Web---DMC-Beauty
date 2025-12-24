// src/js/admin/dashboard-admin.js
import { getProducts } from "./products-store.js";
import { getAdmins } from "./users-store.js";

const totalProductsEl = document.getElementById("totalProducts");
const totalUsersEl = document.getElementById("totalUsers");
const syncNoteEl = document.getElementById("syncNote");

// ✅ API yang sama seperti fetch.js (OpenBeautyFacts)
const API_URL =
  "https://world.openbeautyfacts.org/cgi/search.pl?search_terms=serum&search_simple=1&action=process&json=1";

// helper safe JSON
function safeParse(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ?? fallback;
  } catch {
    return fallback;
  }
}

async function loadCounts() {
  // ✅ 1) hitung produk local
  const localProducts = getProducts();
  const localCount = Array.isArray(localProducts) ? localProducts.length : 0;

  // ✅ 2) hitung produk API publik
  let apiCount = 0;
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (Array.isArray(data.products)) {
      apiCount = data.products.slice(0, 20).length;
    }
  } catch (err) {
    console.warn("❌ API products gagal:", err);
  }

  // ✅ total produk = API + local
  const totalProducts = apiCount + localCount;
  if (totalProductsEl) totalProductsEl.textContent = totalProducts;

  // ✅ 3) hitung user local
  const users = safeParse("users", []);
  const userCount = Array.isArray(users) ? users.length : 0;

  if (totalUsersEl) totalUsersEl.textContent = userCount;

  // note
  if (syncNoteEl) {
    syncNoteEl.textContent = `Synced: ${apiCount} API products + ${localCount} local products`;
  }
}

// ✅ STEP 6: Render list admin
function renderAdmins() {
  const list = document.getElementById("adminList");
  if (!list) return; // kalau element belum ditaruh di dashboard.html

  const admins = getAdmins();
  list.innerHTML = "";

  if (!admins.length) {
    list.innerHTML = `<li class="text-gray-500">No admin found</li>`;
    return;
  }

  admins.forEach((a) => {
    list.innerHTML += `
      <li class="flex items-center justify-between border-b pb-2">
        <div>
          <p class="font-semibold text-gray-800">${a.name}</p>
          <p class="text-sm text-gray-500">${a.email}</p>
        </div>
        <span class="px-3 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
          admin
        </span>
      </li>
    `;
  });
}

// ✅ Jalankan semuanya
loadCounts();
renderAdmins();
