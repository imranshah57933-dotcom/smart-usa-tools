"use client";

import { useState } from "react";
import { InputField } from "@/components/ui/InputField";
import { Button } from "@/components/ui/Button";
import { submitContactForm } from "@/lib/api";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const response = await submitContactForm({ name, email, subject, message });

    if (response.data?.received) {
      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } else {
      // Demo success when API not configured
      if (response.error?.includes("API not configured")) {
        setStatus("success");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMsg(response.error || "Something went wrong. Please try again.");
      }
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <h2 className="text-xl font-semibold text-text">Message Sent!</h2>
        <p className="mt-2 text-text-muted">
          Thank you for reaching out. We&apos;ll get back to you as soon as possible.
        </p>
        <Button className="mt-6" onClick={() => setStatus("idle")}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
      <InputField label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <InputField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <InputField label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} required />
      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium text-text">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm shadow-sm transition-all duration-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-600">{errorMsg}</p>
      )}
      <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
