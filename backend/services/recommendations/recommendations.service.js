import { pool } from "../../config/db.js";

// Simple heuristic recommender: surfaces the subjects with the lowest
// mastery_score and the flashcards most often rated "hard".
// TODO: evolve into an adaptive model that factors in recency and streaks.

export async function getWeakSubjects(userId, limit = 5) {
  const { rows } = await pool.query(
    `SELECT s.name, up.mastery_score
     FROM user_progress up
     JOIN subjects s ON s.id = up.subject_id
     WHERE up.user_id = $1
     ORDER BY up.mastery_score ASC
     LIMIT $2`,
    [userId, limit]
  );
  return rows;
}

export async function getHardFlashcards(userId, limit = 10) {
  const { rows } = await pool.query(
    `SELECT f.id, f.front, f.back, COUNT(*) AS hard_count
     FROM flashcard_reviews fr
     JOIN flashcards f ON f.id = fr.flashcard_id
     WHERE fr.user_id = $1 AND fr.rating = 'hard'
     GROUP BY f.id
     ORDER BY hard_count DESC
     LIMIT $2`,
    [userId, limit]
  );
  return rows;
}
