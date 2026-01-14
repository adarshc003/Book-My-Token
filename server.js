const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
dotenv.config();


const app = express();

app.use(express.json());



// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/users", require("./routes/userRoutes"));

// Static
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 5000;

// MongoDB
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`http://localhost:${PORT}/`);
  });
});

