const Blog = require("../models/Blog");

// Get all blogs
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({}).populate("author", "name email");
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single blog by ID
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("author", "name email");
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create blog with image upload
const createBlog = async (req, res) => {
  try {
    const { title, content, category, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const parsedTags = Array.isArray(tags)
      ? tags
      : typeof tags === "string"
        ? tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [];

    const imageUrl = req.file
      ? req.file.path || req.file.secure_url || req.file.url || null
      : null;

    const blog = await Blog.create({
      title,
      content,
      category,
      tags: parsedTags,
      image: imageUrl,
      author: req.user ? req.user._id : undefined,
    });

    res.status(201).json(blog);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: "Validation failed", details: err.errors });
    }
    res.status(500).json({ message: err.message });
  }
};

// Update blog with image upload
const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    // Temporarily removed auth check for testing
    // if (!req.user) {
    //   return res.status(401).json({ message: "Not authorized" });
    // }
    // if (blog.author.toString() !== req.user._id.toString()) {
    //   return res.status(403).json({ message: "Not authorized" });
    // }

    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;
    blog.category = req.body.category || blog.category;
    blog.tags = req.body.tags || blog.tags;
    if (req.file) {
      blog.image = req.file.path || req.file.secure_url || req.file.url || blog.image;
    }

    await blog.save();
    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete blog
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // Temporarily removed auth check for testing
    // if (!req.user) {
    //   return res.status(401).json({ message: "Not authorized" });
    // }
    // if (blog.author.toString() !== req.user._id.toString()) {
    //   return res.status(403).json({ message: "Not authorized" });
    // }

    await Blog.findByIdAndDelete(req.params.id);
    res.json({ message: "Blog deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
 
// Like / Unlike a blog (toggle)
const toggleLike = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    const userIdStr = req.user._id.toString();
    const hasLiked = blog.likes.some((u) => u.toString() === userIdStr);
    if (hasLiked) {
      blog.likes = blog.likes.filter((u) => u.toString() !== userIdStr);
    } else {
      blog.likes.push(req.user._id);
    }
    await blog.save();
    return res.json({
      _id: blog._id,
      likes: blog.likes,
      likesCount: blog.likes.length,
      liked: !hasLiked,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports.toggleLike = toggleLike;