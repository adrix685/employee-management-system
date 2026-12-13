
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");
const adminRoutes = require("./routes/adminRoutes");
// Import JWT Authentication Middleware
const authMiddleware = require("./middleware/authMiddleware");

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
// Protect all Employee APIs using JWT Authentication
app.use("/api/employees", authMiddleware, employeeRoutes);
app.use("/api/admin", adminRoutes);

// Test API
app.get("/", (req, res) => {
  res.send("Employee Management System API is running!");
});

// Server configuration
const PORT = process.env.PORT || 5000;

// Connect database and start server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();

