const mongoose = require("mongoose");

// Schema for blog posts.
const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 90 },
  category: { type: String, required: true },
  excerpt: { type: String, required: true, maxlength: 180 },
  content: { type: String, required: true },
  author: { type: String, required: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);
