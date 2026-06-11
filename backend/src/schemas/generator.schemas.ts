import { z } from "zod";

const invoiceItemSchema = z.object({
  description: z.string().min(1).max(200),
  quantity: z.number().positive(),
  unitPrice: z.number().min(0),
});

export const invoiceSchema = z.object({
  businessName: z.string().min(1).max(200),
  businessEmail: z.string().email().optional().or(z.literal("")),
  clientName: z.string().min(1).max(200),
  invoiceNumber: z.string().min(1).max(50),
  invoiceDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  items: z.array(invoiceItemSchema).min(1),
  taxPercent: z.number().min(0).max(100).default(0),
  notes: z.string().max(1000).optional(),
});

export const qrCodeSchema = z.object({
  text: z.string().min(1).max(2000),
});

export const coverLetterSchema = z.object({
  fullName: z.string().min(1).max(100),
  jobTitle: z.string().min(1).max(200),
  companyName: z.string().min(1).max(200),
  experienceLevel: z.enum(["entry-level", "mid-level", "senior-level"]),
  skills: z.array(z.string().min(1).max(100)).min(1).max(20),
  tone: z.enum(["professional", "enthusiastic", "formal"]).default("professional"),
});

export const motivationalLetterSchema = z.object({
  fullName: z.string().min(1).max(100),
  purpose: z.string().min(1).max(200),
  institutionName: z.string().min(1).max(200),
  background: z.string().min(1).max(2000),
  goals: z.string().min(1).max(2000),
  tone: z.enum(["professional", "enthusiastic", "formal"]).default("professional"),
});
