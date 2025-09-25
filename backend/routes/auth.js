import express from "express";
import pool from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  const { name, mobile, password } = req.body;

  try {
    // Check duplicate
    const existingUser = await pool.query("SELECT * FROM users WHERE mobile=$1", [mobile]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: "Mobile number already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const result = await pool.query(
      "INSERT INTO users (name, mobile, password) VALUES ($1, $2, $3) RETURNING id, name, mobile",
      [name, mobile, hashedPassword]
    );

    res.json({ msg: "Signup successful", user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { mobile, password } = req.body;
  try {
    const user = await pool.query("SELECT * FROM users WHERE mobile=$1", [mobile]);
    if (!user.rows.length) return res.status(400).json({ msg: "User not found" });

    const validPass = await bcrypt.compare(password, user.rows[0].password);
    if (!validPass) return res.status(400).json({ msg: "Invalid password" });

    const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ msg: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
