import { Router, Request, Response } from "express";
import { sendSuccess } from "../utils/response";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  sendSuccess(res, {
    status: "ok",
    service: "Smart USA Tools API",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

export default router;
