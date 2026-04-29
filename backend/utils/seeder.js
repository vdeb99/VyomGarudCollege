// utils/seeder.js
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Post = require("../models/Post");

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");

const USERS_DATA = [
  { name: "Administrator",            email: "admin@vyomgarud.in",  password: "admin123",  role: "admin",  designation: "Platform Administrator" },
  { name: "Wing Cdr. Arjun Mehta",   email: "arjun@vyomgarud.in",  password: "author123", role: "author", designation: "Aerospace Systems Engineer" },
  { name: "Dr. Priya Nambiar",       email: "priya@vyomgarud.in",  password: "author123", role: "author", designation: "Defense Systems Analyst" },
];

const POSTS_DATA = (userMap) => [
  {
    title: "MALE UAV Systems: Beyond Visual Line of Sight Operations",
    excerpt: "Medium Altitude Long Endurance UAVs are redefining persistent surveillance capabilities...",
    content: `## Introduction\n\nMALE UAV systems represent the pinnacle of unmanned persistent ISR capability...`,
    tags: ["BVLOS", "ISR", "Autonomy"],
    author: userMap["Wing Cdr. Arjun Mehta"],
    authorName: "Wing Cdr. Arjun Mehta",
    authorRole: "Aerospace Systems Engineer",
    status: "published",
    pinned: true,
    featured: true,
    readTime: 8,
    views: 4821,
    coverGradient: "from-blue-600 to-cyan-400",
    publishedAt: new Date("2025-11-15"),
    slug: slugify('MALE UAV Systems: Beyond Visual Line of Sight Operations')
  }
];

const seedDB = async () => {
  try {
    await connectDB();
    console.log("🌱 Starting database seed...");

    // Clear existing data
    await User.deleteMany();
    await Post.deleteMany();
    console.log("🗑️  Cleared existing data");

    // Create users one by one to trigger the password hashing hook
    const createdUsers = [];
    for (let user of USERS_DATA) {
      // ✅ Using .create() ensures the password gets hashed correctly
      const createdUser = await User.create(user); 
      createdUsers.push(createdUser);
    }

    const userMap = {};
    createdUsers.forEach((u) => (userMap[u.name] = u._id));
    console.log(`👤 Created ${createdUsers.length} users (Passwords Hashed)`);

    // Create posts
    const postsData = POSTS_DATA(userMap);
    await Post.insertMany(postsData);
    console.log(`📝 Created ${postsData.length} posts`);

    console.log("\n✅ Database seeded successfully!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("  Admin Login:");
    console.log("  Email   : admin@vyomgarud.in");
    console.log("  Password: admin123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyDB = async () => {
  await connectDB();
  await User.deleteMany();
  await Post.deleteMany();
  console.log("💥 Database destroyed successfully");
  process.exit(0);
};

if (process.argv[2] === "--destroy") {
  destroyDB();
} else {
  seedDB();
}