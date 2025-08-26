const express = require("express");
const { getUsers, deleteUser, deleteBlogAdmin } = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/users", protect, admin, getUsers);
router.delete("/users/:id", protect, admin, deleteUser);
router.delete("/blogs/:id", protect, admin, deleteBlogAdmin);

module.exports = router;
