const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

// Import Job Routes
const jobRoutes = require("./routes/jobRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Test Route
app.get("/", (req, res) => {
    res.send("Welcome to JobTrack Backend!");
});

// Job API Routes
app.use("/api/jobs", jobRoutes);
console.log("Job routes loaded successfully!");

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
           console.log(`Server running on port ${PORT}`);
    });
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB connection failed:", error.message);
    });