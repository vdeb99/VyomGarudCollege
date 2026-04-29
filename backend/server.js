// server.js
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");


dotenv.config();


connectDB();


const app = express();




app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Body parser — parse incoming JSON requests
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// HTTP request logger (dev mode only)
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// ── Health Check 
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "VyomGarudBlogs API is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// ── API Routes 
app.use("/api/auth",       require("./routes/authRoutes"));
app.use("/api/posts",      require("./routes/postRoutes"));


app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  🚀  VyomGarudBlogs API Server");
  console.log(`  📡  Port      : ${PORT}`);
  console.log(`  🌍  Mode      : ${process.env.NODE_ENV}`);
  console.log(`  🔗  Health    : http://localhost:${PORT}/api/health`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("");
});