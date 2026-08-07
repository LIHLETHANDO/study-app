import { pool } from "../config/db.js";

export async function getDashboard(req, res, next) {
  try {
    const [profile, attempts, streak] = await Promise.all([
      pool.query("SELECT xp, level, streak_days FROM profiles WHERE user_id = $1", [req.user.id]),
      pool.query(
        "SELECT COUNT(*) AS quiz_count, AVG(score) AS avg_score FROM quiz_attempts WHERE user_id = $1",
        [req.user.id]
      ),
      pool.query(
        "SELECT COUNT(*) AS sessions FROM study_sessions WHERE user_id = $1",
        [req.user.id]
      ),
    ]);

    res.json({
      profile: profile.rows[0] || null,
      quizStats: attempts.rows[0],
      totalSessions: streak.rows[0].sessions,
    });
  } catch (err) {
    next(err);
  }
}

export async function getAnalytics(req, res, next) {
  try {
    const byWeek = await pool.query(
      `SELECT date_trunc('week', completed_at) AS week, AVG(score) AS avg_score, COUNT(*) AS attempts
       FROM quiz_attempts WHERE user_id = $1
       GROUP BY week ORDER BY week`,
      [req.user.id]
    );
    res.json({ weeklyPerformance: byWeek.rows });
  } catch (err) {
    next(err);
  }
}

export async function getRecommendations(req, res, next) {
  try {
    // TODO: implement recommendation logic in services/recommendations
    // e.g. lowest mastery_score topics from user_progress, weak flashcard tags, etc.
    const weakAreas = await pool.query(
      `SELECT subject_id, mastery_score FROM user_progress
       WHERE user_id = $1 ORDER BY mastery_score ASC LIMIT 5`,
      [req.user.id]
    );
    res.json({ recommendations: weakAreas.rows });
  } catch (err) {
    next(err);
  }
}
