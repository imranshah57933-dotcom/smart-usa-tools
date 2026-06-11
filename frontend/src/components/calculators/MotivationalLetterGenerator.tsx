"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { SelectField } from "@/components/ui/SelectField";
import { Button } from "@/components/ui/Button";
import { Copy, Check } from "lucide-react";

const toneOptions = [
  { value: "professional", label: "Professional" },
  { value: "enthusiastic", label: "Enthusiastic" },
  { value: "formal", label: "Formal" },
];

const purposeOptions = [
  { value: "university", label: "University Admission" },
  { value: "scholarship", label: "Scholarship Application" },
  { value: "program", label: "Professional Program" },
  { value: "other", label: "Other" },
];

export function MotivationalLetterGenerator() {
  const [purpose, setPurpose] = useState("university");
  const [institution, setInstitution] = useState("");
  const [background, setBackground] = useState("");
  const [goals, setGoals] = useState("");
  const [tone, setTone] = useState("professional");
  const [letter, setLetter] = useState("");
  const [copied, setCopied] = useState(false);

  function generate() {
    const purposeLabel = purposeOptions.find((p) => p.value === purpose)?.label || "application";
    const greeting = tone === "formal" ? "Dear Admissions Committee," : "Dear Review Committee,";
    const closing = tone === "enthusiastic" ? "With great enthusiasm," : "Respectfully,";

    const draft = `${greeting}

I am writing to apply for ${purposeLabel}${institution ? ` at ${institution}` : ""}. This opportunity represents an important step toward achieving my personal and professional goals.

${background ? `My background: ${background}\n\n` : ""}${goals ? `My goals: ${goals}\n\n` : ""}I believe that this program aligns with my aspirations and will provide the foundation I need to make a meaningful contribution in my field.

I am committed to bringing dedication, curiosity, and a strong work ethic to this opportunity. Thank you for considering my application.

${closing}
[Your Name]`;

    setLetter(draft);
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="card space-y-4 p-6">
        <SelectField label="Purpose" options={purposeOptions} value={purpose} onChange={(e) => setPurpose(e.target.value)} />
        <InputField label="Institution / Company" value={institution} onChange={(e) => setInstitution(e.target.value)} />
        <InputField label="Your Background" value={background} onChange={(e) => setBackground(e.target.value)} hint="Brief summary of education or experience" />
        <InputField label="Your Goals" value={goals} onChange={(e) => setGoals(e.target.value)} hint="What you hope to achieve" />
        <SelectField label="Tone" options={toneOptions} value={tone} onChange={(e) => setTone(e.target.value)} />
        <Button onClick={generate} className="w-full sm:w-auto">Generate Letter</Button>
      </div>
      {letter && (
        <div className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-text">Generated Draft</h3>
            <Button variant="outline" size="sm" onClick={copyToClipboard}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
          <pre className="whitespace-pre-wrap text-sm leading-relaxed text-text-muted font-sans">{letter}</pre>
        </div>
      )}
    </div>
  );
}
