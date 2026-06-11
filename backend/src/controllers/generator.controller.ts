import { Request, Response, NextFunction } from "express";
import { sendSuccess } from "../utils/response";
import { generateInvoice, generateInvoicePdf } from "../services/generators/invoice.service";
import { generateQrCode } from "../services/generators/qrCode.service";
import { generateCoverLetter } from "../services/generators/coverLetter.service";
import { generateMotivationalLetter } from "../services/generators/motivationalLetter.service";

export const generatorController = {
  invoice: (req: Request, res: Response) => {
    sendSuccess(res, generateInvoice(req.body), "Invoice generated successfully");
  },

  invoicePdf: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const pdf = await generateInvoicePdf(req.body);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="invoice-${req.body.invoiceNumber}.pdf"`
      );
      res.send(pdf);
    } catch (error) {
      next(error);
    }
  },

  qrCode: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await generateQrCode(req.body.text);
      sendSuccess(res, result, "QR code generated successfully");
    } catch (error) {
      next(error);
    }
  },

  coverLetter: (req: Request, res: Response) => {
    sendSuccess(res, generateCoverLetter(req.body), "Cover letter generated successfully");
  },

  motivationalLetter: (req: Request, res: Response) => {
    sendSuccess(
      res,
      generateMotivationalLetter(req.body),
      "Motivational letter generated successfully"
    );
  },
};
