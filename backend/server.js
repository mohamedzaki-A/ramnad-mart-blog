// server.js - Ramnad Mart Blog backend API (Module 04)
// Features: MongoDB connection, JWT auth, blog CRUD, static frontend serving.

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");
const User = require("./models/User");
const Post = require("./models/Post");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ---- 1. Connect to MongoDB ----
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });

// ---- 2. Auth middleware: verify the JWT sent in the Authorization header ----
function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ success: false, message: "Login required." });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // { id, name, email }
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Session expired. Please login again." });
  }
}

// ---- 3. Static frontend (serves index.html, css, js from the project root) ----
app.use(express.static(path.join(__dirname, "..")));

// ==================== AUTH ====================

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({ success: false, message: "Name, email and a password of at least 6 characters are required." });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ success: false, message: "This email is already registered. Please login." });

    const hashed = await bcrypt.hash(password, 10); // password is never stored as plain text
    const user = await User.create({ name, email: email.toLowerCase(), password: hashed });

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Registration failed. Please try again." });
  }
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user) return res.status(401).json({ success: false, message: "Email or password is incorrect." });

    const match = await bcrypt.compare(password || "", user.password);
    if (!match) return res.status(401).json({ success: false, message: "Email or password is incorrect." });

    const token = jwt.sign({ id: user._id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ success: false, message: "Login failed. Please try again." });
  }
});

// GET logged-in profile (used by the dashboard/profile page)
app.get("/api/auth/me", auth, (req, res) => {
  res.json({ success: true, user: { id: req.user.id, name: req.user.name, email: req.user.email } });
});

// ==================== BLOG CRUD ====================

// READ: all blogs (public, newest first). Supports ?search= and ?category=
app.get("/api/blogs", async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};
    if (category) query.category = category;
    if (search) {
      const text = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      query.$or = [{ title: text }, { category: text }, { excerpt: text }];
    }

    const blogs = await Post.find(query).sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, count: blogs.length, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not load blogs." });
  }
});

// READ: one blog by id (public) - powers blog.html
app.get("/api/blogs/:id", async (req, res) => {
  try {
    const blog = await Post.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found." });
    res.json({ success: true, blog });
  } catch (err) {
    res.status(404).json({ success: false, message: "Blog not found." });
  }
});

// READ: only the logged-in user's blogs (dashboard)
app.get("/api/my-blogs", auth, async (req, res) => {
  try {
    const blogs = await Post.find({ authorId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, count: blogs.length, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not load your blogs." });
  }
});

// CREATE: publish a new blog (requires login)
app.post("/api/blogs", auth, async (req, res) => {
  try {
    const { title, category, excerpt, content } = req.body;
    if (!title || !category || !excerpt || !content) {
      return res.status(400).json({ success: false, message: "Title, category, description and story are all required." });
    }

    const blog = await Post.create({ title, category, excerpt, content, author: req.user.name, authorId: req.user.id });
    res.status(201).json({ success: true, message: "Blog published!", blog });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not publish the blog." });
  }
});

// UPDATE: edit a blog (only the owner can update)
app.put("/api/blogs/:id", auth, async (req, res) => {
  try {
    const blog = await Post.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found." });
    if (String(blog.authorId) !== String(req.user.id)) {
      return res.status(403).json({ success: false, message: "You can only edit your own blogs." });
    }

    const { title, category, excerpt, content } = req.body;
    if (title) blog.title = title;
    if (category) blog.category = category;
    if (excerpt) blog.excerpt = excerpt;
    if (content) blog.content = content;
    await blog.save();

    res.json({ success: true, message: "Blog updated!", blog });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not update the blog." });
  }
});

// DELETE: remove a blog (only the owner can delete)
app.delete("/api/blogs/:id", auth, async (req, res) => {
  try {
    const blog = await Post.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found." });
    if (String(blog.authorId) !== String(req.user.id)) {
      return res.status(403).json({ success: false, message: "You can only delete your own blogs." });
    }

    await blog.deleteOne();
    res.json({ success: true, message: "Blog deleted." });
  } catch (err) {
    res.status(500).json({ success: false, message: "Could not delete the blog." });
  }
});

// ---- Health / info ----
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Backend API is working!", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

// Favicon: serve the emoji-free RM mark as an inline SVG so /favicon.ico does not 404.
const faviconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#448b5b"/><text x="16" y="22" font-family="Arial" font-size="14" font-weight="bold" fill="white" text-anchor="middle">RM</text></svg>`;
app.get("/favicon.ico", (req, res) => {
  res.type("image/svg+xml").send(faviconSVG);
});

// ---- 4. Start server ----
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
