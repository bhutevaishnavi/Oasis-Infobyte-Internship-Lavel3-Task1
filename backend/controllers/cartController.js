// Get cart for logged-in user
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id }).populate("pizzas.pizzaId");
    res.json(cart || { pizzas: [] });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Add item to cart for logged-in user
exports.addToCart = async (req, res) => {
  try {
    const { pizzaId, quantity } = req.body;

    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      cart = new Cart({ userId: req.user.id, pizzas: [{ pizzaId, quantity }] });
    } else {
      const item = cart.pizzas.find(p => p.pizzaId == pizzaId);
      if (item) {
        item.quantity += quantity;
      } else {
        cart.pizzas.push({ pizzaId, quantity });
      }
    }

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
