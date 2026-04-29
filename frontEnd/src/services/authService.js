// src/services/authService.js
import api from "./api";

// Login and store token
export const login = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  if (data.success) {
    localStorage.setItem("vyomgarud_token", data.data.token);
    localStorage.setItem("vyomgarud_user", JSON.stringify(data.data));
  }
  return data.data;
};

// Logout — clear storage
export const logout = () => {
  localStorage.removeItem("vyomgarud_token");
  localStorage.removeItem("vyomgarud_user");
};

// Get currently stored user
export const getCurrentUser = () => {
  const user = localStorage.getItem("vyomgarud_user");
  return user ? JSON.parse(user) : null;
};

// Get logged-in user profile from API
export const getMe = async () => {
  const { data } = await api.get("/auth/me");
  return data.data;
};