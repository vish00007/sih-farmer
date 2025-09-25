import express from "express";
import { verifyToken } from "../middleware/auth.js";
import pool from "../db.js";

const router = express.Router();

router.get("/profile", verifyToken, async (req, res) => {
  try {
    const user = await pool.query("SELECT id, name, mobile FROM users WHERE id=$1", [req.userId]);
    res.json(user.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
