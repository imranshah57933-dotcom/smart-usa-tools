"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";
import { Plus, Trash2, Printer, Download } from "lucide-react";

interface LineItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export function InvoiceGenerator() {
  const [businessName, setBusinessName] = useState("Your Business LLC");
  const [clientName, setClientName] = useState("Client Name");
  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState("");
  const [taxPercent, setTaxPercent] = useState("8");
  const [notes, setNotes] = useState("Thank you for your business!");
  const [items, setItems] = useState<LineItem[]>([
    { id: "1", name: "Consulting Services", quantity: 10, price: 150 },
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const tax = subtotal * ((parseFloat(taxPercent) || 0) / 100);
  const total = subtotal + tax;

  function addItem() {
    setItems([...items, { id: Date.now().toString(), name: "", quantity: 1, price: 0 }]);
  }

  function removeItem(id: string) {
    if (items.length > 1) setItems(items.filter((i) => i.id !== id));
  }

  function updateItem(id: string, field: keyof LineItem, value: string | number) {
    setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  }

  function handlePrint() {
    window.print();
  }

  function handleDownloadPdf() {
    alert("PDF download will be available when backend export is connected. Use Print for now.");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField label="Business Name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
        <InputField label="Client Name" value={clientName} onChange={(e) => setClientName(e.target.value)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField label="Invoice Number" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} />
          <InputField label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <InputField label="Due Date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <InputField label="Tax (%)" type="number" min="0" step="0.01" value={taxPercent} onChange={(e) => setTaxPercent(e.target.value)} />

        <div className="space-y-3">
          <p className="text-sm font-medium text-text">Line Items</p>
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-end gap-2 rounded-lg border border-border p-3">
              <div className="min-w-[120px] flex-1">
                <InputField label="Item" value={item.name} onChange={(e) => updateItem(item.id, "name", e.target.value)} />
              </div>
              <div className="w-20">
                <InputField label="Qty" type="number" min="1" value={item.quantity} onChange={(e) => updateItem(item.id, "quantity", parseInt(e.target.value, 10) || 0)} />
              </div>
              <div className="w-28">
                <InputField label="Price" type="number" min="0" step="0.01" value={item.price} onChange={(e) => updateItem(item.id, "price", parseFloat(e.target.value) || 0)} />
              </div>
              <button type="button" onClick={() => removeItem(item.id)} className="mb-1 rounded-lg p-2 text-red-500 hover:bg-red-50" aria-label="Remove item">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={addItem}>
            <Plus className="h-4 w-4" /> Add Item
          </Button>
        </div>

        <InputField label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>

      <div className="card p-6" id="invoice-preview">
        <h3 className="mb-6 text-lg font-semibold text-text">Invoice Preview</h3>
        <div className="space-y-4 text-sm">
          <div className="flex justify-between border-b border-border pb-4">
            <div>
              <p className="font-semibold text-text">{businessName}</p>
              <p className="text-text-muted">Invoice #{invoiceNumber}</p>
            </div>
            <div className="text-right text-text-muted">
              <p>Date: {date}</p>
              {dueDate && <p>Due: {dueDate}</p>}
            </div>
          </div>
          <p className="text-text-muted">Bill To: <span className="font-medium text-text">{clientName}</span></p>
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-text-muted">
                <th className="pb-2">Item</th>
                <th className="pb-2 text-right">Qty</th>
                <th className="pb-2 text-right">Price</th>
                <th className="pb-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-border/50">
                  <td className="py-2">{item.name || "—"}</td>
                  <td className="py-2 text-right">{item.quantity}</td>
                  <td className="py-2 text-right">{formatCurrency(item.price)}</td>
                  <td className="py-2 text-right">{formatCurrency(item.quantity * item.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="space-y-1 border-t border-border pt-4 text-right">
            <p>Subtotal: {formatCurrency(subtotal)}</p>
            <p>Tax ({taxPercent}%): {formatCurrency(tax)}</p>
            <p className="text-lg font-semibold text-brand-700">Total: {formatCurrency(total)}</p>
          </div>
          {notes && <p className="border-t border-border pt-4 text-text-muted">{notes}</p>}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4" /> Print Invoice
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownloadPdf}>
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
