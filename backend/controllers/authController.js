const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const upload = require("../middleware/uploadMiddleware");

// 🔑 Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// ✅ SIGNUP: name, email, password
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Please provide all fields" });
  }

  const userExists = await User.findOne({ email });
  if (userExists) return res.status(400).json({ message: "User already exists" });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  });
};

// ✅ LOGIN: name + password
const loginUser = async (req, res) => {
  const { name, password } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Please provide name" });
  }
  if ( !password) {
    return res.status(400).json({ message: "Please provide password" });
  }
  

  const user = await User.findOne({ name });
  if (user && (await bcrypt.compare(password, user.password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};

// ✅ GET PROFILE
const getMe = async (req, res) => {
  res.json(req.user);
};

// ✅ UPDATE PROFILE: name, aboutText, aboutImage (multipart)
const updateMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { name, aboutText } = req.body;
    if (name) user.name = name;
    if (typeof aboutText === "string") user.aboutText = aboutText;
    if (req.file) user.aboutImage = req.file.path; // cloudinary url if configured

    await user.save();
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      aboutText: user.aboutText,
      aboutImage: user.aboutImage,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📤 Export in CommonJS style
module.exports = {
  registerUser,
  loginUser,
  getMe,
  updateMe,
};
