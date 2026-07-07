const express = require("express");
const router = express.Router();

// Import controller functions
const authController = require("../controllers/authController");

// Import rate limiter
const { authLimiter } = require("../middleware/rateLimiter");

// Debug logs
console.log("register:", typeof authController.register);
console.log("login:", typeof authController.login);
console.log("logout:", typeof authController.logout);
console.log("authLimiter:", typeof authLimiter);

// Routes
router.post("/register", authController.register);
router.post("/login", authLimiter, authController.login);
router.post("/logout", authController.logout);

module.exports = router;