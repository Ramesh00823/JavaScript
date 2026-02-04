document.addEventListener("DOMContentLoaded", function () {

  let addToCartRequested = false;

  const addToCartBtn = document.getElementById("addToCart");
  const cartMessage = document.getElementById("cartMessage");
  const formContainer = document.getElementById("formContainer");
  const form = document.getElementById("registerForm");
  const themeToggle = document.getElementById("themeToggle");

  /* ---------------- ADD TO CART LOGIC ---------------- */

  addToCartBtn.addEventListener("click", function () {
    addToCartRequested = true;
    formContainer.style.display = "block";
    cartMessage.textContent = "";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
      form.reset();
      formContainer.style.display = "none";

      if (addToCartRequested) {
        cartMessage.textContent = "Product added to cart successfully!";
        addToCartRequested = false;
      }
    }
  });

  ["name", "email", "password", "confirmPassword"].forEach(id => {
    document.getElementById(id).addEventListener("blur", validateForm);
  });

  /* ---------------- DARK / LIGHT MODE ---------------- */

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const theme = document.body.classList.contains("dark-mode")
      ? "dark"
      : "light";

    localStorage.setItem("theme", theme);
  });

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }

});

/* ---------------- PASSWORD TOGGLE ---------------- */

function togglePassword(id) {
  const field = document.getElementById(id);
  field.type = field.type === "password" ? "text" : "password";
}

/* ---------------- VALIDATION FUNCTIONS ---------------- */

function validateForm() {
  let valid = true;
  clearErrors();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");

  if (name.value.trim() === "") {
    showError(name, "nameError", "Full name is required");
    valid = false;
  }

  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    showError(email, "emailError", "Enter a valid email address");
    valid = false;
  }

  if (password.value.length < 8) {
    showError(password, "passwordError", "Password must be at least 8 characters");
    valid = false;
  }

  if (password.value !== confirmPassword.value) {
    showError(confirmPassword, "confirmError", "Passwords do not match");
    valid = false;
  }

  return valid;
}

function showError(input, errorId, message) {
  input.classList.add("error");
  document.getElementById(errorId).textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error-text").forEach(e => e.textContent = "");
  document.querySelectorAll("input").forEach(i => i.classList.remove("error"));
}
