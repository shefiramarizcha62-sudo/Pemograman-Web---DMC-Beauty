$(document).ready(function () {

  const apiUrl =
    "https://world.openbeautyfacts.org/cgi/search.pl?search_terms=serum&search_simple=1&action=process&json=1";

  const container = $("#apiProducts");
  if (!container.length) return;

  let allProducts = [];

  container.html("<p class='text-center text-gray-500'>Loading products...</p>");

  // ✅ helper: ambil produk local admin
  function getLocalProducts() {
    try {
      return JSON.parse(localStorage.getItem("products")) || [];
    } catch {
      return [];
    }
  }

  // ✅ helper: merge produk local + api
  function mergeProducts(apiProducts) {
    const localProducts = getLocalProducts();

    // localProducts kita taruh di atas biar kelihatan duluan
    return [...localProducts, ...apiProducts];
  }

  $.getJSON(apiUrl, function (data) {
    const apiProducts = (data.products || []).slice(0, 20);

    allProducts = mergeProducts(apiProducts);
    renderProducts(allProducts);

  }).fail(function () {

    // kalau API gagal, minimal tampilkan local products
    allProducts = getLocalProducts();
    renderProducts(allProducts);

    container.prepend(
      "<p class='text-center text-red-500 mb-4'>API Failed. Showing local products only.</p>"
    );
  });

  function renderProducts(products) {
    container.empty();

    if (!products.length) {
      container.html("<p class='text-center text-gray-500'>No products found.</p>");
      return;
    }

    products.forEach((product) => {

      // ✅ bedain local vs api
      const isLocal = !!product.id && !!product.name;

      // ✅ unify field
      const name  = product.name || product.product_name || "No Name";
      const brand = product.brand || product.brands || "No Brand";

      // ✅ image
      const image =
        product.image ||
        product.image_front_small_url ||
        "../LOGO/default.png";

      // ✅ price (kalau local pakai product.price, kalau api generate)
      const price = isLocal
        ? product.price
        : window.generatePrice(product.code || "");


      // ✅ link detail
      const link = isLocal
        ? `detail.html?localId=${product.id}`
        : `detail.html?code=${product.code}`;


      container.append(`
        <a
          href="${link}"
          class="group block bg-white rounded-xl shadow-md overflow-hidden
                 transform transition duration-300
                 hover:scale-[1.03] hover:shadow-xl"
        >
          <div class="overflow-hidden">
            <img
              src="${image}"
              class="w-full h-64 object-cover
                     transition duration-300
                     group-hover:scale-110"
            />
          </div>

          <div class="p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-1">
              ${name}
            </h3>
            <p class="text-gray-500 text-sm mb-3">
              ${brand}
            </p>
            <p class="text-pink-600 font-bold text-lg">
              Rp ${Number(price).toLocaleString("id-ID")}
            </p>
          </div>
        </a>
      `);
    });
  }

  // 🔥 SEARCH DARI NAVBAR
  document.addEventListener("shop-search", (e) => {
    const keyword = e.detail.toLowerCase();

    const filtered = allProducts.filter((product) => {
      const name = (product.name || product.product_name || "").toLowerCase();
      const brand = (product.brand || product.brands || "").toLowerCase();

      return name.includes(keyword) || brand.includes(keyword);
    });

    renderProducts(filtered);
  });

});
