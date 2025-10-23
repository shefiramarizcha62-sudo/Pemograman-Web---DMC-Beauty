$(document).ready(function () {
  const apiUrl = "../../php/fetch_products.php"; // path relatif ke products.html

  const container = $("#apiProducts");
  if (!container.length) return;

  container.html("<p class='text-center text-gray-500'>Loading products...</p>");

  $.getJSON(apiUrl, function (data) {
    container.empty();

    data.forEach((product) => {
      const image = product.image || "../LOGO/default.png";
      const name = product.name || "No Name";
      const price = product.price ? `Rp ${product.price.toLocaleString()}` : "N/A";
      const alt = product.alt || "Product Image";

      const productCard = `
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <img src="${image}" alt="${alt}" class="w-full h-56 object-cover"/>
          <div class="p-6">
            <h3 class="text-lg font-semibold text-gray-900">${name}</h3>
            <p class="text-pink-600 font-bold mt-2">${price}</p>
            <button onclick="viewDetail('${product.code || ''}')"
              class="mt-4 bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg w-full">
              View More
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
  if(code) {
    window.location.href = `detail.html?code=${code}`;
  } else {
    alert("Detail not available");
  }
}
