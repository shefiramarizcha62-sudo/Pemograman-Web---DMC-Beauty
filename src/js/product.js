document.addEventListener("DOMContentLoaded", () => {
  // Format harga
  document.querySelectorAll(".price").forEach((el) => {
    const value = parseInt(el.dataset.price, 10);
    if (Number.isNaN(value)) return;

    el.textContent = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  });

  // Tombol View All (sementara masih direct)
  const viewAllBtn = document.getElementById("viewAllBtn");
  if (!viewAllBtn) return;

  viewAllBtn.addEventListener("click", () => {
    window.location.href = "products.html";
  });
});
