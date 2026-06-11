"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { QRCodeSVG } from "qrcode.react";

export function QRCodeGenerator() {
  const [text, setText] = useState("https://smartusatools.com");
  const [generated, setGenerated] = useState("https://smartusatools.com");

  function handleGenerate() {
    setGenerated(text.trim() || "https://smartusatools.com");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <InputField
          label="Text or URL"
          value={text}
          onChange={(e) => setText(e.target.value)}
          hint="Enter a URL, text, phone number, or other content"
        />
        <Button onClick={handleGenerate} className="w-full sm:w-auto">
          Generate QR Code
        </Button>
      </div>
      <div className="card flex flex-col items-center justify-center p-8">
        <div className="rounded-xl border border-border bg-white p-6">
          <QRCodeSVG value={generated} size={200} level="M" includeMargin />
        </div>
        <p className="mt-4 max-w-xs text-center text-sm text-text-muted break-all">
          {generated}
        </p>
      </div>
    </div>
  );
}
