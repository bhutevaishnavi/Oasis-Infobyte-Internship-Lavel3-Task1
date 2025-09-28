const mongoose = require("mongoose");

const pizzaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 50, // prevents free/negative price
    },
    image: {
      type: String,
      default: "/images/default-pizza.jpg", // fallback image
    },
  },
  { timestamps: true } // ⏱ auto adds createdAt & updatedAt
);

module.exports = mongoose.model("Pizza", pizzaSchema);
