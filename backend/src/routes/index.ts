import { Router } from "express";
import healthRoutes from "./health.routes";
import calculatorRoutes from "./calculator.routes";
import generatorRoutes from "./generator.routes";
import contactRoutes from "./contact.routes";
import contentRoutes from "./content.routes";

const router = Router();

router.use("/health", healthRoutes);
router.use("/calculators", calculatorRoutes);
router.use("/generators", generatorRoutes);
router.use("/contact", contactRoutes);
router.use("/content", contentRoutes);

export default router;
