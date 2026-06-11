import { Router } from "express";
import { contentController } from "../controllers/content.controller";

const router = Router();

router.get("/tools", contentController.listTools);
router.get("/tools/:slug", contentController.getTool);
router.get("/guides", contentController.listGuides);

export default router;
