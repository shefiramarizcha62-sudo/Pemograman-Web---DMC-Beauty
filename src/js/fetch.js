$(document).ready(function () {
  const apiUrl =
    "https://world.openbeautyfacts.org/cgi/search.pl?search_terms=serum&search_simple=1&action=process&json=1";

  // Ambil container tempat produk ditampilkan
  const container = $("#apiProducts");
  if (!container.length) return; // kalau di halaman lain, biar gak error

  // Tampilkan loading
  container.html("<p class='text-center text-gray-500'>Loading products...</p>");

  $.getJSON(apiUrl, function (data) {
    const products = data.products.slice(0, 9);
    container.empty();

    products.forEach((product) => {
      const image = product.image_front_small_url || "../LOGO/default.png";
      const name = product.product_name || "No Name";
      const brand = product.brands || "No Brand";
      const category =
        product.categories_tags?.[0]?.replace("en:", "") || "Skincare";

      const productCard = `
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="${image}" alt="${name}" class="w-full h-56 object-cover"/>
          <div class="p-6">
            <h3 class="text-lg font-semibold text-gray-900">${name}</h3>
            <p class="text-gray-600 text-sm mb-2">${brand}</p>
            <p class="text-pink-600 text-sm">${category}</p>
            <button onclick="viewDetail('${product.code}')"
              class="mt-4 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg w-full">
              View Detail
            </button>
          </div>
        </div>`;
      container.append(productCard);
    });
  }).fail(function () {
    container.html(
      `<p class="text-center text-red-500">Failed to load products.</p>`
    );
  });
});

function viewDetail(code) {
  window.location.href = `detail.html?code=${code}`;
}
