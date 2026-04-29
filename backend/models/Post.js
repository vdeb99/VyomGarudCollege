// models/Post.js
const mongoose = require("mongoose");
const slugifyLib = require("slugify");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Post title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    excerpt: {
      type: String,
      required: [true, "Excerpt is required"],
      maxlength: [500, "Excerpt cannot exceed 500 characters"],
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 10,
        message: "A post can have at most 10 tags",
      },
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Author is required"],
    },
    authorName: {
      // denormalized for display speed
      type: String,
      default: "",
    },
    authorRole: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },
    pinned: {
      type: Boolean,
      default: false,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    readTime: {
      type: Number,
      default: 5,
      min: [1, "Read time must be at least 1 minute"],
      max: [120, "Read time cannot exceed 120 minutes"],
    },
    views: {
      type: Number,
      default: 0,
    },
    coverGradient: {
      type: String,
      default: "from-blue-600 to-cyan-400",
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    expiresAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// ── Indexes for fast querying ─────────────────────────────────────────────────
// postSchema.index({ slug: 1 });
postSchema.index({ tags: 1 });
postSchema.index({ status: 1 });
postSchema.index({ pinned: -1, publishedAt: -1 });
postSchema.index({ title: "text", excerpt: "text", content: "text" }); // full-text search

// ── Auto slug + publishedAt on save ──────────────────────────────────────────
postSchema.pre("save", async function (next) {
  // Generate slug from title if new or title changed
  if (this.isModified("title") || this.isNew) {
    let baseSlug = slugifyLib(this.title, { lower: true, strict: true });
    let slug = baseSlug;
    let count = 1;
    // Ensure slug uniqueness
    while (await mongoose.model("Post").findOne({ slug, _id: { $ne: this._id } })) {
      slug = `${baseSlug}-${count++}`;
    }
    this.slug = slug;
  }

  // Set publishedAt when post is first published
  if (this.isModified("status") && this.status === "published" && !this.publishedAt) {
    this.publishedAt = new Date();
  }

  next();
});

// ── Virtual: check if expired ─────────────────────────────────────────────────
postSchema.virtual("isExpired").get(function () {
  return this.expiresAt ? new Date(this.expiresAt) < new Date() : false;
});

module.exports = mongoose.model("Post", postSchema);