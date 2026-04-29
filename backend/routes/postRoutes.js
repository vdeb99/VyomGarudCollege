// routes/postRoutes.js
const express = require("express");
const router = express.Router();
const {
  getPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  togglePin,
  getAnalytics,
} = require("../controllers/postController");
const { protect, adminOnly, authorOrAdmin } = require("../middleware/authMiddleware");

// Public routes
router.get("/", getPosts);
router.get("/:slug", getPostBySlug);

// Private routes
router.post("/", protect, authorOrAdmin, createPost);
router.put("/:id", protect, authorOrAdmin, updatePost);
router.delete("/:id", protect, authorOrAdmin, deletePost);

// Admin-only routes
router.patch("/:id/pin", protect, adminOnly, togglePin);
router.get("/admin/analytics", protect, adminOnly, getAnalytics);

module.exports = router;