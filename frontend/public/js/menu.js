// public/js/menu.js
document.addEventListener("DOMContentLoaded", () => {
  const cartCountEl = document.getElementById("cart-count");

  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalQty = cart.reduce((sum, it) => sum + (it.quantity || 0), 0);
    if (cartCountEl) cartCountEl.textContent = totalQty;
  }

  document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      // ✅ Require login before adding to cart
      const user = localStorage.getItem("user");
      if (!user) {
        alert("⚠️ Please login to add pizzas to your cart.");
        window.location.href = "login.html";
        return;
      }

      const name = btn.dataset.name;         // from menu.html
      const price = parseInt(btn.dataset.price, 10);
      const image = btn.dataset.image;       // added

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existing = cart.find(it => it.name === name);
      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name, price, image, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      alert(`${name} added to cart!`);
    });
  });

  // Initial badge update
  updateCartCount();
});
