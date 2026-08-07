import { pool } from "../config/db.js";

export async function listQuizzes(req, res, next) {
  try {
    const result = await pool.query(
      "SELECT id, title, difficulty, created_at FROM quizzes WHERE user_id = $1 ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

export async function getQuiz(req, res, next) {
  try {
    const quiz = await pool.query("SELECT * FROM quizzes WHERE id = $1 AND user_id = $2", [
      req.params.id,
      req.user.id,
    ]);
    if (!quiz.rows[0]) return res.status(404).json({ error: "Quiz not found" });

    const questions = await pool.query(
      "SELECT id, question_text, question_type, options FROM questions WHERE quiz_id = $1",
      [req.params.id]
    );

    res.json({ ...quiz.rows[0], questions: questions.rows });
  } catch (err) {
    next(err);
  }
}

export async function submitQuiz(req, res, next) {
  try {
    const { answers } = req.body; // [{ questionId, answer }]
    const questions = await pool.query("SELECT id, correct_answer FROM questions WHERE quiz_id = $1", [
      req.params.id,
    ]);

    const correctMap = Object.fromEntries(questions.rows.map((q) => [q.id, q.correct_answer]));
    const total = questions.rows.length;
    const correct = answers.filter((a) => correctMap[a.questionId] === a.answer).length;
    const score = total > 0 ? (correct / total) * 100 : 0;

    const attempt = await pool.query(
      "INSERT INTO quiz_attempts (quiz_id, user_id, score) VALUES ($1, $2, $3) RETURNING *",
      [req.params.id, req.user.id, score]
    );

    // TODO: award XP, update streak, update user_progress mastery scores

    res.status(201).json({ score, correct, total, attempt: attempt.rows[0] });
  } catch (err) {
    next(err);
  }
}
