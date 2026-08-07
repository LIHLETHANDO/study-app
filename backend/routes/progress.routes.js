import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import * as progressController from "../controllers/progress.controller.js";

const router = Router();

router.get("/dashboard", requireAuth, progressController.getDashboard);
router.get("/analytics", requireAuth, progressController.getAnalytics);
router.get("/recommendations", requireAuth, progressController.getRecommendations);

export default router;
