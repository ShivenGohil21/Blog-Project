const express = require("express");
const { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog, toggleLike } = require("../controllers/blogController");
const upload = require("../middleware/uploadMiddleware");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// GET routes
router.get("/", getAllBlogs);
router.get("/:id", getBlogById);

// POST routes
router.post("/", upload.single("image"), createBlog);
router.post("/create", upload.single("image"), createBlog);

// PUT routes
router.put("/:id", upload.single("image"), updateBlog);
router.put("/update/:id", upload.single("image"), updateBlog);

// DELETE routes
router.delete("/:id", deleteBlog);

// LIKE routes
router.post("/:id/like", protect, toggleLike);

module.exports = router;
