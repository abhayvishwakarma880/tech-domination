"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

const needs = ["Website", "Mobile app", "Custom software", "Not sure yet"];

// No backend needed: the form opens WhatsApp with the details pre-filled.
export default function ContactForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [need, setNeed] = useState(needs[0]);
  const [msg, setMsg] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Tech Domination,\nName: ${name}\nBusiness: ${business}\nLooking for: ${need}\n${msg}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-2xl border border-ink/15 bg-white px-5 py-4 text-base outline-none transition-colors focus:border-blue";

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Your name
          <input required value={name} onChange={(e) => setName(e.target.value)} className={`${field} mt-2`} autoComplete="name" />
        </label>
        <label className="block text-sm font-medium">
          Business name
          <input value={business} onChange={(e) => setBusiness(e.target.value)} className={`${field} mt-2`} autoComplete="organization" />
        </label>
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => (
            <button
              type="button"
              key={n}
              onClick={() => setNeed(n)}
              aria-pressed={need === n}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                need === n ? "border-blue bg-blue text-white" : "border-ink/15 hover:border-ink"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-medium">
        Tell us a little about your project
        <textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} className={`${field} mt-2 resize-none`} />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-paper transition-colors hover:bg-blue"
      >
        Send on WhatsApp
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M2 8h12M9 3l5 5-5 5" />
        </svg>
      </button>
    </form>
  );
}
