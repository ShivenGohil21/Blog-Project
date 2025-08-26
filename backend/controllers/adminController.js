const User = require("../models/User");
const Blog = require("../models/Blog");

const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

const deleteBlogAdmin = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog deleted" });
};

module.exports = { getUsers, deleteUser, deleteBlogAdmin };
