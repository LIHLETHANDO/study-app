import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import * as aiController from "../controllers/ai.controller.js";

const router = Router();

router.post("/chat", requireAuth, aiController.chat);
router.post("/summarize", requireAuth, aiController.summarize);
router.post("/generate-quiz", requireAuth, aiController.generateQuiz);
router.post("/generate-flashcards", requireAuth, aiController.generateFlashcards);

export default router;
