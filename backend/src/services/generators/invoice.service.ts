import PDFDocument from "pdfkit";
import { roundMoney } from "../../utils/money";
import type { z } from "zod";
import type { invoiceSchema } from "../../schemas/generator.schemas";

type InvoiceInput = z.infer<typeof invoiceSchema>;

export function generateInvoice(input: InvoiceInput) {
  const items = input.items.map((item) => ({
    description: item.description,
    quantity: item.quantity,
    unitPrice: roundMoney(item.unitPrice),
    lineTotal: roundMoney(item.quantity * item.unitPrice),
  }));

  const subtotal = roundMoney(items.reduce((sum, i) => sum + i.lineTotal, 0));
  const taxAmount = roundMoney(subtotal * (input.taxPercent / 100));
  const total = roundMoney(subtotal + taxAmount);

  return {
    invoiceNumber: input.invoiceNumber,
    businessName: input.businessName,
    clientName: input.clientName,
    invoiceDate: input.invoiceDate,
    dueDate: input.dueDate ?? null,
    subtotal,
    taxAmount,
    total,
    items,
    notes: input.notes ?? null,
  };
}

export function generateInvoicePdf(input: InvoiceInput): Promise<Buffer> {
  const invoice = generateInvoice(input);

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const chunks: Buffer[] = [];

    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.fontSize(20).text(invoice.businessName, { align: "left" });
    doc.moveDown(0.5);
    doc.fontSize(12).text(`Invoice #${invoice.invoiceNumber}`);
    doc.text(`Date: ${invoice.invoiceDate}`);
    if (invoice.dueDate) doc.text(`Due: ${invoice.dueDate}`);
    doc.moveDown();
    doc.text(`Bill To: ${invoice.clientName}`);
    doc.moveDown();

    invoice.items.forEach((item) => {
      doc.text(
        `${item.description} — Qty: ${item.quantity} × $${item.unitPrice.toFixed(2)} = $${item.lineTotal.toFixed(2)}`
      );
    });

    doc.moveDown();
    doc.text(`Subtotal: $${invoice.subtotal.toFixed(2)}`);
    doc.text(`Tax: $${invoice.taxAmount.toFixed(2)}`);
    doc.fontSize(14).text(`Total: $${invoice.total.toFixed(2)}`, { underline: true });

    if (invoice.notes) {
      doc.moveDown();
      doc.fontSize(10).text(invoice.notes);
    }

    doc.end();
  });
}
