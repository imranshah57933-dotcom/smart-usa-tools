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

const experienceOptions = [
  { value: "entry", label: "Entry Level" },
  { value: "mid", label: "Mid Level" },
  { value: "senior", label: "Senior Level" },
];

export function CoverLetterGenerator() {
  const [fullName, setFullName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [experience, setExperience] = useState("mid");
  const [skills, setSkills] = useState("");
  const [tone, setTone] = useState("professional");
  const [letter, setLetter] = useState("");
  const [copied, setCopied] = useState(false);

  function generate() {
    const expLabel = experienceOptions.find((e) => e.value === experience)?.label || "experienced";
    const greeting = tone === "formal" ? "Dear Hiring Manager," : "Hello,";
    const closing = tone === "enthusiastic" ? "Excited to connect," : "Sincerely,";

    const draft = `${greeting}

I am writing to express my interest in the ${jobTitle} position at ${company}. As a ${expLabel.toLowerCase()} professional${fullName ? `, ${fullName}` : ""}, I am confident that my background aligns well with your team's needs.

${skills ? `My key skills include ${skills}. ` : ""}Throughout my career, I have developed strong abilities relevant to this role and am eager to contribute to ${company}'s continued success.

I would welcome the opportunity to discuss how my experience can benefit your organization. Thank you for considering my application.

${closing}
${fullName || "[Your Name]"}`;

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
        <InputField label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <InputField label="Job Title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
        <InputField label="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} />
        <SelectField label="Experience Level" options={experienceOptions} value={experience} onChange={(e) => setExperience(e.target.value)} />
        <InputField label="Key Skills" value={skills} onChange={(e) => setSkills(e.target.value)} hint="Comma-separated, e.g. project management, communication" />
        <SelectField label="Tone" options={toneOptions} value={tone} onChange={(e) => setTone(e.target.value)} />
        <Button onClick={generate} className="w-full sm:w-auto">Generate Cover Letter</Button>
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
