import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import * as achievementsController from "../controllers/achievements.controller.js";

const router = Router();

router.get("/", requireAuth, achievementsController.listAchievements);

export default router;
