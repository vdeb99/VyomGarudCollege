// src/services/postService.js
import api from "./api";

// Get all posts with optional filters
export const getPosts = async (params = {}) => {
  const { data } = await api.get("/posts", { params });
  return data;
};

// Get single post by slug
export const getPostBySlug = async (slug) => {
  const { data } = await api.get(`/posts/${slug}`);
  return data.data;
};

// Create new post (admin/author)
export const createPost = async (postData) => {
  const { data } = await api.post("/posts", postData);
  return data.data;
};

// Update existing post
export const updatePost = async (id, postData) => {
  const { data } = await api.put(`/posts/${id}`, postData);
  return data.data;
};

// Delete post
export const deletePost = async (id) => {
  const { data } = await api.delete(`/posts/${id}`);
  return data;
};

// Toggle pin
export const togglePin = async (id) => {
  const { data } = await api.patch(`/posts/${id}/pin`);
  return data;
};

// Get admin analytics
export const getAnalytics = async () => {
  const { data } = await api.get("/posts/admin/analytics");
  return data.data;
};