// src/js/admin/users-admin.js
import {
  initUsers,
  getUsers,
  getNextUserId,
  addUser,
  updateUser,
  deleteUser
} from "./users-store.js";

initUsers();

const tbody = document.getElementById("usersTableBody");
const addBtn = document.getElementById("addUserBtn");

const modal = document.getElementById("userModal");
const modalTitle = document.getElementById("modalTitle");

const form = document.getElementById("userForm");
const cancelBtn = document.getElementById("cancelBtn");

const inputId = document.getElementById("userId");
const inputName = document.getElementById("userName");
const inputEmail = document.getElementById("userEmail");
const inputRole = document.getElementById("userRole");

// logged in admin info
const activeUser = localStorage.getItem("activeUser");

function badge(role) {
  return role === "admin"
    ? "bg-purple-100 text-purple-800"
    : "bg-blue-100 text-blue-800";
}

function openModal(user = null) {
  modal.classList.remove("hidden");
  modal.classList.add("flex");

  if (user) {
    modalTitle.textContent = "Edit User";
    inputId.value = user.id;
    inputName.value = user.name;
    inputEmail.value = user.email;
    inputRole.value = user.role;

    // ✅ optional: email jangan bisa diganti (lebih aman)
    inputEmail.disabled = true;
    inputEmail.classList.add("bg-gray-100");
  } else {
    modalTitle.textContent = "Add User";
    form.reset();
    inputId.value = "";
    inputEmail.disabled = false;
    inputEmail.classList.remove("bg-gray-100");
  }
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function render() {
  const users = getUsers();
  tbody.innerHTML = "";

  users.forEach(u => {
    tbody.innerHTML += `
      <tr class="border-t">
        <td class="px-4 py-3 text-sm text-gray-700">${u.id}</td>
        <td class="px-4 py-3 text-sm text-gray-700">${u.name}</td>
        <td class="px-4 py-3 text-sm text-gray-700">${u.email}</td>
        <td class="px-4 py-3 text-sm text-gray-700">
          <span class="px-2 py-1 rounded-full text-xs ${badge(u.role)}">
            ${u.role}
          </span>
        </td>
        <td class="px-4 py-3 text-center space-x-2">
          <button class="edit-btn text-blue-500 hover:text-blue-700" data-id="${u.id}">
            <i class="fa-solid fa-edit"></i>
          </button>
          <button class="delete-btn text-red-500 hover:text-red-700" data-id="${u.id}">
            <i class="fa-solid fa-trash"></i>
          </button>
        </td>
      </tr>
    `;
  });
}

addBtn.addEventListener("click", () => openModal());

cancelBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// ✅ submit add/edit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const id = inputId.value ? parseInt(inputId.value) : getNextUserId();
  const user = {
    id,
    name: inputName.value.trim(),
    email: inputEmail.value.trim().toLowerCase(),
    role: inputRole.value
  };

  try {
    if (inputId.value) {
      // ✅ prevent admin change their own role to user
      if (activeUser === user.email && user.role !== "admin") {
        alert("You cannot change your own role!");
        return;
      }
      updateUser(user);
    } else {
      addUser(user);
    }

    closeModal();
    render();
    alert("✅ User saved!");
  } catch (err) {
    alert("❌ " + err.message);
  }
});

// ✅ edit/delete buttons
document.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".edit-btn");
  const delBtn = e.target.closest(".delete-btn");

  if (editBtn) {
    const id = parseInt(editBtn.dataset.id);
    const user = getUsers().find(u => u.id === id);
    if (user) openModal(user);
  }

  if (delBtn) {
    const id = parseInt(delBtn.dataset.id);
    const user = getUsers().find(u => u.id === id);

    if (!user) return;

    // ✅ prevent delete self
    if (user.email === activeUser) {
      alert("❌ You cannot delete your own account.");
      return;
    }

    if (confirm("Are you sure you want to delete this user?")) {
      try {
        deleteUser(id);
        render();
      } catch (err) {
        alert("❌ " + err.message);
      }
    }
  }
});

render();
