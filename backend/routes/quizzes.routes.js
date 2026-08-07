import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import * as quizzesController from "../controllers/quizzes.controller.js";

const router = Router();

router.get("/", requireAuth, quizzesController.listQuizzes);
router.get("/:id", requireAuth, quizzesController.getQuiz);
router.post("/:id/submit", requireAuth, quizzesController.submitQuiz);

export default router;
