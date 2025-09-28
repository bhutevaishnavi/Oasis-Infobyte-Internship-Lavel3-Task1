// const express = require("express");
// const router = express.Router();
// const { register, login } = require("../controllers/authController");

// // Register route
// router.post("/register", register);

// // Login route
// router.post("/login", login);

// module.exports = router;




const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);

module.exports = router;

