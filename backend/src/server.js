
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import routes
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");
const passwordRoutes = require("./routes/passwordRoutes");

// Import middleware and database
const errorMiddleware = require("./middleware/errorMiddleware");
const connectDB = require("./config/db");

const app = express();

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Parse JSON requests
app.use(express.json());

// Root route
app.get("/", (req, res) => {
    res.status(200).send("Notes Management API is running");
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/auth", passwordRoutes);
app.use("/api/notes", noteRoutes);

// Error middleware (keep last)
app.use(errorMiddleware);

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
