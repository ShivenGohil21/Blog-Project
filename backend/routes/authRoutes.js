const express = require("express");
const { registerUser, loginUser, getMe, updateMe } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const router = express.Router();

// Signup with name + email + password
router.post("/signup", registerUser);

// Login with email + password
router.post("/login", loginUser);

// Profile (token required)
router.get("/me", protect, getMe);

// Update profile (multipart for about image)
router.put("/me", protect, upload.single("aboutImage"), updateMe);

module.exports = router;
