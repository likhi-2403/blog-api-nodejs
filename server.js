const express = require("express");
const cors = require("cors");
require("dotenv").config();
const postRoutes = require("./src/routes/postRoutes");
const authRoutes = require("./src/routes/authRoutes");
const logger = require("./src/middleware/logger");

const app = express();

// Middleware
app.use(cors());
app.use(logger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/posts", postRoutes);
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Blog API");
});

// Health Check Route
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Server is running successfully",
        timestamp: new Date()
    });
});

// Port
const PORT = process.env.PORT || 3000;

const errorHandler = require("./src/middleware/errorHandler");

app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});