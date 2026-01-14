const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");

// GET DOCTORS FOR BOOK APPOINTMENT
router.get("/doctors", protect, async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("name");
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: "Failed to load doctors" });
  }
});

module.exports = router;
