// Import required modules
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
const userRoutes = require("./routes/userRoutes");
// Import rate limiter
const { apiLimiter } = require("./middleware/rateLimiter");

const app = express();

// Connect Database
connectDB();

// Enable CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON
app.use(express.json());

// Apply API rate limiter
app.use("/api", apiLimiter);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);


app.use("/api/users", userRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("Blog API is running...");
});

module.exports = app;