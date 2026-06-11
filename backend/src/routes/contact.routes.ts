import { Router } from "express";
import { validateBody } from "../middleware/validateRequest";
import { contactSchema } from "../schemas/contact.schemas";
import { submitContact } from "../controllers/contact.controller";

const router = Router();

router.post("/", validateBody(contactSchema), submitContact);

export default router;
