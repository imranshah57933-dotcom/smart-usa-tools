import { Request, Response, NextFunction } from "express";
import { sendSuccess } from "../utils/response";
import { sendContactEmail } from "../services/email/email.service";

export async function submitContact(req: Request, res: Response, next: NextFunction) {
  try {
    await sendContactEmail(req.body);
    sendSuccess(
      res,
      { received: true },
      "Your message has been received. Thank you for contacting us."
    );
  } catch (error) {
    next(error);
  }
}
