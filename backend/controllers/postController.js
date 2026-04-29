// controllers/postController.js
const asyncHandler = require("express-async-handler");
const Post = require("../models/Post");

const getPosts = asyncHandler(async (req, res) => {
  const {
    search,
    tag,
    status = "published",
    sort = "newest",
    page = 1,
    limit = 12,
    pinned,
    featured,
    includeExpired = "false",
  } = req.query;

  // ── Build filter object ───────────────────────────────────────────────────
  const filter = {};

  // Status filter (admins can request drafts; public gets published only)
  if (req.user && req.user.role === "admin") {
    if (status !== "all") filter.status = status;
  } else {
    filter.status = "published";
  }

  // Exclude expired posts unless explicitly requested
  if (includeExpired === "false") {
    filter.$or = [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }];
  }

  // Tag filter
  if (tag) filter.tags = { $in: [tag] };

  // Pinned filter
  if (pinned === "true") filter.pinned = true;

  // Featured filter
  if (featured === "true") filter.featured = true;

  // Full-text search (uses MongoDB text index)
  if (search) {
    filter.$text = { $search: search };
  }

  // ── Build sort object ─────────────────────────────────────────────────────
  let sortObj = {};
  if (search) {
    sortObj = { score: { $meta: "textScore" } }; // relevance sort for search
  } else {
    sortObj.pinned = -1; // always show pinned first
    if (sort === "newest") sortObj.publishedAt = -1;
    else if (sort === "oldest") sortObj.publishedAt = 1;
    else if (sort === "popular") sortObj.views = -1;
  }

  // ── Pagination ────────────────────────────────────────────────────────────
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const skip = (pageNum - 1) * limitNum;

  const [posts, total] = await Promise.all([
    Post.find(filter)
      .populate("author", "name designation")
      .sort(sortObj)
      .skip(skip)
      .limit(limitNum)
      .select("-content"), // exclude full content for list view
    Post.countDocuments(filter),
  ]);

  res.json({
    success: true,
    count: posts.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: posts,
  });
});

const getPostBySlug = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ slug: req.params.slug })
    .populate("author", "name designation bio");

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  // Increment view count (fire and forget)
  Post.findByIdAndUpdate(post._id, { $inc: { views: 1 } }).exec();

  res.json({ success: true, data: post });
});

const createPost = asyncHandler(async (req, res) => {
  const {
    title,
    excerpt,
    content,
    tags,
    status,
    pinned,
    featured,
    readTime,
    expiresAt,
    coverGradient,
    authorName,
    authorRole,
  } = req.body;

  if (!title || !excerpt || !content) {
    res.status(400);
    throw new Error("Title, excerpt, and content are required");
  }
  console.log(authorName)
  const post = await Post.create({
    title,
    excerpt,
    content,
    tags: tags || [],
    status: status || "draft",
    pinned: pinned || false,
    featured: featured || false,
    readTime: readTime || 5,
    expiresAt: expiresAt || null,
    coverGradient: coverGradient || "from-blue-600 to-cyan-400",
    author: req.user._id,
    authorName: authorName || req.user.name,
    authorRole: authorRole || req.user.designation,
  });

  await post.populate("author", "name designation");

  res.status(201).json({ success: true, data: post });
});

const updatePost = asyncHandler(async (req, res) => {
  let post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (
    post.author.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    res.status(403);
    throw new Error("Not authorized to edit this post");
  }

  const {
    title, excerpt, content, tags, status,
    pinned, featured, readTime, expiresAt, coverGradient,
    authorName, authorRole,
  } = req.body;

  Object.assign(post, {
    ...(title && { title }),
    ...(excerpt && { excerpt }),
    ...(content && { content }),
    ...(tags !== undefined && { tags }),
    ...(status && { status }),
    ...(pinned !== undefined && { pinned }),
    ...(featured !== undefined && { featured }),
    ...(readTime && { readTime }),
    ...(expiresAt !== undefined && { expiresAt }),
    ...(coverGradient && { coverGradient }),
    ...(authorName && { authorName }),
    ...(authorRole && { authorRole }),
  });

  const updated = await post.save();
  await updated.populate("author", "name designation");

  res.json({ success: true, data: updated });
});

const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (
    post.author.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    res.status(403);
    throw new Error("Not authorized to delete this post");
  }

  await post.deleteOne();
  res.json({ success: true, message: "Post deleted successfully" });
});


const togglePin = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  post.pinned = !post.pinned;
  await post.save();

  res.json({
    success: true,
    message: `Post ${post.pinned ? "pinned" : "unpinned"} successfully`,
    data: { pinned: post.pinned },
  });
});


const getAnalytics = asyncHandler(async (req, res) => {
  const [
    totalPosts,
    publishedPosts,
    draftPosts,
    pinnedPosts,
    expiredPosts,
    totalViews,
    topPosts,
  ] = await Promise.all([
    Post.countDocuments(),
    Post.countDocuments({ status: "published" }),
    Post.countDocuments({ status: "draft" }),
    Post.countDocuments({ pinned: true }),
    Post.countDocuments({ expiresAt: { $lt: new Date() } }),
    Post.aggregate([{ $group: { _id: null, total: { $sum: "$views" } } }]),
    Post.find({ status: "published" })
      .sort({ views: -1 })
      .limit(5)
      .select("title slug views publishedAt"),
  ]);

  res.json({
    success: true,
    data: {
      counts: {
        total: totalPosts,
        published: publishedPosts,
        draft: draftPosts,
        pinned: pinnedPosts,
        expired: expiredPosts,
        totalViews: totalViews[0]?.total || 0,
      },
      topPosts,
    },
  });
});

module.exports = {
  getPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  togglePin,
  getAnalytics,
};