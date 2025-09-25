import express from "express";
import { verifyToken } from "../middleware/auth.js";
import pool from "../db.js";

const router = express.Router();

// Dashboard data (specific to logged-in user)
router.get("/", verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.name, u.mobile,
              p.location, p.land_area, p.soil_type, p.irrigation_method, p.crops
       FROM users u
       LEFT JOIN user_profiles p ON u.id = p.user_id
       WHERE u.id = $1`,
      [req.userId]
    );

    if (!result.rows.length) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json({ dashboard: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
