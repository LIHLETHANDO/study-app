import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import * as usersController from "../controllers/users.controller.js";

const router = Router();

router.get("/profile", requireAuth, usersController.getProfile);
router.put("/profile", requireAuth, usersController.updateProfile);

export default router;
