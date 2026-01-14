const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET;
const DOCTOR_SECRET = process.env.DOCTOR_SECRET;

//  PATIENT REGISTER 
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "patient"
    });

    res.json({ message: "Patient registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Patient registration failed" });
  }
};

//  DOCTOR REGISTER 
exports.registerDoctor = async (req, res) => {
  try {
    const { name, email, password, secret } = req.body;

    if (secret !== DOCTOR_SECRET) {
      return res.status(403).json({ message: "Invalid access code" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "doctor"
    });

    res.json({ message: "Doctor registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Doctor registration failed" });
  }
};

//  LOGIN (FINAL FIX) 
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // ✅ SAFE ROLE CHECK
    if (role && user.role !== role) {
      return res.status(403).json({
        message: `Please login through ${user.role} login page`
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};
