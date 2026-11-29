
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.send("Ramnad Mart Blog Backend is Running!");
});

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend API is working!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
