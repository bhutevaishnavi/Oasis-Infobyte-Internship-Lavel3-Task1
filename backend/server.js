const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Import Routes
const authRoutes = require("./routes/authRoutes");
const pizzaRoutes = require("./routes/pizzaRoutes");
const cartRoutes = require("./routes/cartRoutes");

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/pizzas", pizzaRoutes); // ⬅️ protect admin POST inside pizzaRoutes
app.use("/api/cart", cartRoutes);   // ⬅️ protect cart routes with auth

// ✅ Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend/public")));

// Default route -> index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/public", "home.html"));
});

// Frontend routes
app.get("/menu", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/public", "menu.html"));
});

app.get("/cart", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/public", "cart.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/public", "login.html"));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/public", "register.html"));
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pizzaapp' , {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
