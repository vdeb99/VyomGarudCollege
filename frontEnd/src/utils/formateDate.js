const formatDate = (d) => new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
const isExpired = (post) => post.expiresAt && new Date(post.expiresAt) < new Date();
const generateId = () => Math.random().toString(36).substr(2, 9);
const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export { formatDate, isExpired, generateId, slugify };