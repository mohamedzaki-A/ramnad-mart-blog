const mongoose = require("mongoose");

// Schema for registered blog users.
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, // bcrypt hash - never stored as plain text
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
