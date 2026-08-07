import { pool } from "../config/db.js";

export async function getProfile(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT u.id, u.email, p.display_name, p.avatar_url, p.xp, p.level, p.streak_days
       FROM users u JOIN profiles p ON p.user_id = u.id
       WHERE u.id = $1`,
      [req.user.id]
    );
    res.json(result.rows[0] || null);
  } catch (err) {
    next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const { display_name, avatar_url } = req.body;
    const result = await pool.query(
      `UPDATE profiles SET display_name = COALESCE($1, display_name),
       avatar_url = COALESCE($2, avatar_url), updated_at = now()
       WHERE user_id = $3 RETURNING *`,
      [display_name, avatar_url, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}
