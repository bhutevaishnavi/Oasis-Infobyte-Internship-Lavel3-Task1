document.addEventListener("DOMContentLoaded", () => {
  // MENU PAGE: Add to Cart
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  if (addToCartButtons.length > 0) {
    addToCartButtons.forEach(button => {
      button.addEventListener("click", () => {
        // ✅ Check authentication before adding to cart
        const user = localStorage.getItem("user");
        if (!user) {
          alert("⚠️ Please login to add items to your cart.");
          window.location.href = "login.html"; // redirect to login
          return;
        }

        const name = button.getAttribute("data-name");
        const price = parseInt(button.getAttribute("data-price"), 10);
        const image = button.getAttribute("data-image");

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // check if item already exists
        const existing = cart.find(it => it.name === name);
        if (existing) {
          existing.quantity += 1;
        } else {
          cart.push({ name, price, quantity: 1, image });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert(`${name} added to cart!`);
        updateCartCount(); // keep badge updated
      });
    });
  }

  // CART PAGE: Render & Update
  const cartItemsEl = document.getElementById("cart-items");
  const cartTotalEl = document.getElementById("cart-total");
  const cartCountEl = document.getElementById("cart-count");

  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalQty = cart.reduce((sum, it) => sum + (it.quantity || 0), 0);
    if (cartCountEl) cartCountEl.textContent = totalQty;
  }

  function renderCart() {
    if (!cartItemsEl || !cartTotalEl) return; // only run if on cart page

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
      cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
      cartTotalEl.textContent = "Total: ₹0";
      return;
    }

    let total = 0;
    cartItemsEl.innerHTML = cart.map((item, index) => {
      const price = Number(item.price) || 0;
      const qty = Number(item.quantity) || 1;
      const subtotal = price * qty;
      total += subtotal;
      return `
        <div class="cart-item" style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
          <img src="${item.image}" alt="${item.name}" class="cart-img" 
               style="width:60px;height:60px;object-fit:cover;border-radius:8px;">
          <div style="flex:1;">
            <p style="margin:0;font-weight:bold;">${item.name}</p>
            <p style="margin:0;">₹${price}</p>
          </div>
          <div class="qty-controls" style="display:flex;align-items:center;gap:5px;">
            <button class="decrease" data-index="${index}">-</button>
            <span>${qty}</span>
            <button class="increase" data-index="${index}">+</button>
          </div>
          <span style="margin-left:10px;">₹${subtotal}</span>
          <button class="remove" data-index="${index}" style="margin-left:10px;">❌</button>
        </div>
      `;
    }).join("");

    cartTotalEl.textContent = `Total: ₹${total}`;
  }

  // Handle cart item buttons (increase, decrease, remove)
  if (cartItemsEl) {
    cartItemsEl.addEventListener("click", (e) => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      const index = e.target.dataset.index;

      if (e.target.classList.contains("increase")) {
        cart[index].quantity++;
      } else if (e.target.classList.contains("decrease")) {
        if (cart[index].quantity > 1) cart[index].quantity--;
      } else if (e.target.classList.contains("remove")) {
        cart.splice(index, 1);
      } else {
        return;
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
      updateCartCount();
    });
  }

  // Initial load
  renderCart();
  updateCartCount();

  // ✅ Checkout button click
  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("⚠️ Please login to proceed to checkout.");
      window.location.href = "login.html";
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      alert("Your cart is empty! Please add some pizzas first.");
      return;
    }

    // Save cart before checkout
    localStorage.setItem("checkoutCart", JSON.stringify(cart));

    // Redirect to checkout page
    window.location.href = "checkout.html";
  });

  // ✅ Place Order button click
  document.getElementById("placeOrderBtn")?.addEventListener("click", () => {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("⚠️ Please login before placing an order.");
      window.location.href = "login.html";
      return;
    }

    const checkoutCart = JSON.parse(localStorage.getItem("checkoutCart")) || [];

    if (checkoutCart.length === 0) {
      alert("Your checkout cart is empty!");
      return;
    }

    // Here we would send the cart to backend (API request)
    // For now, just simulate
    alert("✅ Order placed successfully!");

    // clear cart
    localStorage.removeItem("cart");
    localStorage.removeItem("checkoutCart");
    window.location.href = "index.html"; // back to home after placing order
  });

  // ✅ Continue Shopping button (redirects to menu)
  document.getElementById("continueShoppingBtn")?.addEventListener("click", () => {
    window.location.href = "menu.html";
  });
});
