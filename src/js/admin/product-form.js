// src/js/admin/product-form.js
import { addProduct, getProductById, updateProduct, getNextProductId } from "./products-store.js";

const form = document.getElementById("productForm");

// inputs
const idInput = document.getElementById("productId");
const nameInput = document.getElementById("productName");
const brandInput = document.getElementById("productBrand");
const categoryInput = document.getElementById("productCategory");
const descInput = document.getElementById("productDescription");
const priceInput = document.getElementById("productPrice");

// image
const imageHiddenInput = document.getElementById("productImage");
const imageFileInput = document.getElementById("productImageFile");
const imagePreview = document.getElementById("imagePreview");

const statusInput = document.getElementById("productStatus");

const params = new URLSearchParams(window.location.search);
const editId = params.get("id");

// file upload -> base64
if (imageFileInput) {
  imageFileInput.addEventListener("change", () => {
    const file = imageFileInput.files[0];
    if (!file) return;

    if (file.size > 1024 * 1024) {
      alert("File terlalu besar! Maks 1MB.");
      imageFileInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      imagePreview.src = base64;
      imageHiddenInput.value = base64;
    };
    reader.readAsDataURL(file);
  });
}

// preload edit
if (editId) {
  const product = getProductById(editId);

  if (!product) {
    alert("Product not found!");
    window.location.href = "products.html";
  } else {
    idInput.value = product.id;
    nameInput.value = product.name;
    brandInput.value = product.brand;
    categoryInput.value = product.category;
    descInput.value = product.description;
    priceInput.value = product.price;

    const img = product.image || "https://via.placeholder.com/120";
    imagePreview.src = img;
    imageHiddenInput.value = img;

    statusInput.value = product.status;
  }
} else {
  imagePreview.src = "https://via.placeholder.com/120";
  imageHiddenInput.value = "";
}

// submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // ✅ id urut
  const newId = editId ? Number(editId) : getNextProductId();

  const productData = {
    id: newId,
    name: nameInput.value.trim(),
    brand: brandInput.value.trim(),
    category: categoryInput.value,
    description: descInput.value.trim(),
    price: Number(priceInput.value),
    image: imageHiddenInput.value || "https://via.placeholder.com/120",
    status: statusInput.value
  };

  if (editId) {
    updateProduct(editId, productData);
    alert("Product updated ✅");
  } else {
    addProduct(productData);
    alert("Product added ✅");
  }

  window.location.href = "products.html";
});
