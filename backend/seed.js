// seed.js - seeds the three demo accounts and 15 demo blog posts into MongoDB.
// Run: npm run seed
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Post = require("./models/Post");
const DEMO_POSTS = require("./demo-posts");
require("dotenv").config();

// Demo accounts (same as the original frontend demo).
const DEMO_ACCOUNTS = [
  { name: "currentgenz", email: "currentgenz@ramnadmart.com", password: "zaki123" },
  { name: "ramnadshopper", email: "ramnadshopper@ramnadmart.com", password: "zaki123" },
  { name: "marketwatcher", email: "marketwatcher@ramnadmart.com", password: "zaki123" }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB");

  await User.deleteMany({});
  await Post.deleteMany({});

  // Hash every password with bcrypt before saving.
  const users = [];
  for (const account of DEMO_ACCOUNTS) {
    const hashed = await bcrypt.hash(account.password, 10);
    users.push(await User.create({ name: account.name, email: account.email, password: hashed }));
  }

  const byEmail = Object.fromEntries(users.map(user => [user.email, user._id]));

  await Post.insertMany(
    DEMO_POSTS.map(post => ({
      title: post.title,
      category: post.category,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      authorId: byEmail[post.email]
    }))
  );

  console.log(`Seeded ${users.length} users and ${DEMO_POSTS.length} posts.`);
  await mongoose.disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });
