// src/js/admin/products-admin.js
import { getProducts, deleteProduct } from "./products-store.js";

const tbody = document.getElementById("productsTableBody");
const emptyState = document.getElementById("emptyState");

// ✅ API OpenBeautyFacts
const API_URL =
  "https://world.openbeautyfacts.org/cgi/search.pl?search_terms=serum&search_simple=1&action=process&json=1";

// format rupiah
function rupiah(n) {
  return `Rp ${Number(n || 0).toLocaleString("id-ID")}`;
}

// status badge
function statusBadge(status) {
  return status === "active"
    ? "bg-green-100 text-green-800"
    : "bg-red-100 text-red-800";
}

// source badge
function sourceBadge(source) {
  return source === "API"
    ? "bg-blue-100 text-blue-700"
    : "bg-purple-100 text-purple-700";
}

// ✅ generate harga dummy dari code (mirip yang kamu pakai)
function generatePrice(code) {
  const num = parseInt(code?.slice(-4)) || Math.floor(Math.random() * 9999);
  return 50000 + (num % 50) * 10000; // range 50k - 550k
}

// ✅ Fetch API products
async function fetchApiProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    if (!data.products || !Array.isArray(data.products)) return [];

    return data.products.slice(0, 20).map((p) => ({
      id: `api-${p.code}`, // biar unik dan tidak bentrok sama local id angka
      name: p.product_name || "No Name",
      brand: p.brands || "No Brand",
      category: "Serum",
      description: p.generic_name || "No description",
      price: generatePrice(p.code),
      image: p.image_front_small_url || "../../LOGO/default.png",
      status: "active",
      source: "API"
    }));
  } catch (err) {
    console.warn("❌ Gagal fetch API products:", err);
    return [];
  }
}

// ✅ normalize local
function normalizeLocalProducts(local) {
  return local.map((p) => ({
    ...p,
    source: "LOCAL"
  }));
}

async function render() {
  tbody.innerHTML = "";

  const localProducts = normalizeLocalProducts(getProducts());
  const apiProducts = await fetchApiProducts();

  const allProducts = [...localProducts, ...apiProducts];

  if (!allProducts.length) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  allProducts.forEach((p) => {
    const isLocal = p.source === "LOCAL";

    const tr = document.createElement("tr");
    tr.className = "border-t";

    tr.innerHTML = `
      <td class="px-4 py-3 text-sm text-gray-700">${p.id}</td>

      <td class="px-4 py-3">
        <img src="${p.image}" alt="${p.name}"
          class="w-12 h-12 object-cover rounded" />
      </td>

      <td class="px-4 py-3 text-sm text-gray-700">
        ${p.name}
        <span class="ml-2 px-2 py-1 rounded-full text-xs ${sourceBadge(p.source)}">
          ${p.source}
        </span>
      </td>

      <td class="px-4 py-3 text-sm text-gray-700">${p.brand}</td>
      <td class="px-4 py-3 text-sm text-gray-700">${p.category}</td>
      <td class="px-4 py-3 text-sm text-gray-700">${rupiah(p.price)}</td>

      <td class="px-4 py-3 text-sm">
        <span class="px-2 py-1 rounded-full text-xs ${statusBadge(p.status)}">
          ${p.status}
        </span>
      </td>

      <td class="px-4 py-3 text-center space-x-2">
        ${
          isLocal
            ? `
          <button class="edit-btn text-blue-500 hover:text-blue-700" data-id="${p.id}">
            <i class="fa-solid fa-edit"></i>
          </button>
          <button class="delete-btn text-red-500 hover:text-red-700" data-id="${p.id}">
            <i class="fa-solid fa-trash"></i>
          </button>
        `
            : `<span class="text-gray-400 text-sm">Read-only</span>`
        }
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// ✅ Event delegation (LOCAL only)
document.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".edit-btn");
  const delBtn = e.target.closest(".delete-btn");

  if (editBtn) {
    const id = editBtn.dataset.id;
    window.location.href = `product-edit.html?id=${id}`;
  }

  if (delBtn) {
    const id = delBtn.dataset.id;
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
      render();
    }
  }
});

render();
