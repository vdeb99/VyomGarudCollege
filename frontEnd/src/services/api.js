// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:9000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ── Attach JWT token to every request automatically ───────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("vyomgarud_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Handle 401 globally (token expired) ──────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("vyomgarud_token");
      localStorage.removeItem("vyomgarud_user");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default api;