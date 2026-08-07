import * as ragService from "../services/ai/rag.js";
import * as summaryService from "../services/summaries/summaries.service.js";
import * as quizService from "../services/quiz/quiz.service.js";

export async function chat(req, res, next) {
  try {
    const { message, conversationId, noteId } = req.body;
    const answer = await ragService.answerQuestion({
      userId: req.user.id,
      message,
      conversationId,
      noteId,
    });
    res.json(answer);
  } catch (err) {
    next(err);
  }
}

export async function summarize(req, res, next) {
  try {
    const { noteId, summaryType } = req.body;
    const summary = await summaryService.generateSummary({ noteId, summaryType });
    res.json(summary);
  } catch (err) {
    next(err);
  }
}

export async function generateQuiz(req, res, next) {
  try {
    const { noteId, numQuestions, difficulty, questionTypes } = req.body;
    const quiz = await quizService.generateQuiz({
      userId: req.user.id,
      noteId,
      numQuestions,
      difficulty,
      questionTypes,
    });
    res.status(201).json(quiz);
  } catch (err) {
    next(err);
  }
}

export async function generateFlashcards(req, res, next) {
  try {
    const { noteId, count } = req.body;
    const flashcards = await quizService.generateFlashcards({
      userId: req.user.id,
      noteId,
      count,
    });
    res.status(201).json(flashcards);
  } catch (err) {
    next(err);
  }
}
