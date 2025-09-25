import express from "express";
import { verifyToken } from "../middleware/auth.js";
import pool from "../db.js";

const router = express.Router();

// Get profile (basic + extended)
router.get("/", verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT u.id, u.name, u.mobile,
              p.location, p.land_area, p.soil_type,
              p.irrigation_method, p.crops
       FROM users u
       LEFT JOIN user_profiles p ON u.id = p.user_id
       WHERE u.id = $1`,
      [req.userId]
    );

    if (!result.rows.length) return res.status(404).json({ msg: "User not found" });

    const profile = result.rows[0];

    // Check all fields for profile completeness
    const isComplete =
      profile.location &&
      profile.land_area &&
      profile.soil_type &&
      profile.irrigation_method &&
      profile.crops;

    res.json({ profile, isComplete });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Create/Update profile
router.post("/", verifyToken, async (req, res) => {
  const { location, land_area, soil_type, irrigation_method, crops } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO user_profiles (user_id, location, land_area, soil_type, irrigation_method, crops)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (user_id)
       DO UPDATE SET location=$2, land_area=$3, soil_type=$4,
                     irrigation_method=$5, crops=$6
       RETURNING *`,
      [req.userId, location, land_area, soil_type, irrigation_method, crops]
    );

    res.json({ msg: "Profile saved successfully", profile: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
