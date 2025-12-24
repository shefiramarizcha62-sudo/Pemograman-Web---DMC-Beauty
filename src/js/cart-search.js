import { getCart } from "./cart.js";

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("searchInput");
  const container = document.getElementById("cartItems");

  if (!input || !container) return;

  let cart = getCart();

  input.addEventListener("input", () => {
    const keyword = input.value.toLowerCase();

    const filtered = cart.filter(item =>
      item.name.toLowerCase().includes(keyword)
    );

    render(filtered);
  });

  function render(items) {
    container.innerHTML = "";

    if (items.length === 0) {
      container.innerHTML = "<p class='text-gray-500'>No items found.</p>";
      return;
    }

    items.forEach(item => {
      container.innerHTML += `
        <div class="bg-white p-4 rounded shadow flex gap-4">
          <img src="${item.image}" class="w-16 h-16 rounded"/>
          <div>
            <p class="font-semibold">${item.name}</p>
            <p class="text-sm text-gray-500">Qty: ${item.qty}</p>
          </div>
        </div>
      `;
    });
  }
});
