const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    pizzas: [
      {
        pizzaId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Pizza",
          required: true,
        },
        quantity: {
          type: Number,
          default: 1,
          min: 1, // Prevents negative/zero quantities
        },
      },
    ],
  },
  { timestamps: true } // ⏱ auto track createdAt & updatedAt
);

// Optional: calculate total price dynamically (virtual field)
cartSchema.virtual("totalPrice").get(function () {
  if (!this.pizzas) return 0;
  return this.pizzas.reduce((sum, item) => {
    if (item.pizzaId && item.pizzaId.price) {
      return sum + item.pizzaId.price * item.quantity;
    }
    return sum;
  }, 0);
});

module.exports = mongoose.model("Cart", cartSchema);
