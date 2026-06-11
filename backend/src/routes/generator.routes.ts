import { Router } from "express";
import { validateBody } from "../middleware/validateRequest";
import { generatorController } from "../controllers/generator.controller";
import {
  invoiceSchema,
  qrCodeSchema,
  coverLetterSchema,
  motivationalLetterSchema,
} from "../schemas/generator.schemas";

const router = Router();

router.post("/invoice", validateBody(invoiceSchema), generatorController.invoice);
router.post("/invoice/pdf", validateBody(invoiceSchema), generatorController.invoicePdf);
router.post("/qr-code", validateBody(qrCodeSchema), generatorController.qrCode);
router.post("/cover-letter", validateBody(coverLetterSchema), generatorController.coverLetter);
router.post(
  "/motivational-letter",
  validateBody(motivationalLetterSchema),
  generatorController.motivationalLetter
);

export default router;
