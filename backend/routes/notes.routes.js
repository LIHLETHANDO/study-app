import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../middleware/auth.js";
import * as notesController from "../controllers/notes.controller.js";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", requireAuth, upload.single("file"), notesController.uploadNote);
router.get("/", requireAuth, notesController.listNotes);
router.get("/:id", requireAuth, notesController.getNote);
router.put("/:id", requireAuth, notesController.updateNote);
router.delete("/:id", requireAuth, notesController.deleteNote);

export default router;
