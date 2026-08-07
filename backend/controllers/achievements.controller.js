import { pool } from "../config/db.js";

export async function listAchievements(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT a.id, a.name, a.description, a.icon, ua.earned_at
       FROM achievements a
       LEFT JOIN user_achievements ua ON ua.achievement_id = a.id AND ua.user_id = $1
       ORDER BY a.name`,
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}
