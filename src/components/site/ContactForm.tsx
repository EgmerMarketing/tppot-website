"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "done" | "error";
type Field = "name" | "email" | "message" | "journey";

const audiences = [
  { value: "parent", label: "Parent or caregiver" },
  { value: "professional", label: "Professional" },
  { value: "media", label: "Media or podcast" },
];

/** Contact form. Posts to /api/contact, which emails the inbox through Resend. */
export default function ContactForm({ defaultAudience = "" }: { defaultAudience?: string }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [field, setField] = useState<Field | null>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    setError("");
    setField(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; field?: Field };
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong. Please try again.");
        setField(data.field ?? null);
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setError("We couldn't reach the server. Please check your connection and try again.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="flex items-start gap-4 rounded-frame-card bg-chip p-6">
        <span className="grid size-10 shrink-0 place-items-center rounded-frame bg-navy text-white">
          <Check aria-hidden="true" strokeWidth={2} className="size-5" />
        </span>
        <div>
          <p ref={doneRef} tabIndex={-1} className="font-sans text-[1.05rem] font-bold text-heading focus:outline-none">
            Thank you. Your message is on its way.
          </p>
          <p className="mt-1 text-muted">Melissa will reply by email.</p>
        </div>
      </div>
    );
  }

  const label = "font-sans text-[0.9375rem] font-bold text-heading";
  const hint = "font-normal text-muted";
  const input =
    "mt-2 block w-full rounded-frame-input border-[1.5px] border-[var(--field-border)] bg-surface px-4 font-sans text-base text-ink transition-[border-color,box-shadow] duration-200 focus:border-heading focus:outline-none focus:ring-4 focus:ring-[rgb(70_150_149/0.25)] aria-[invalid=true]:border-error dark:focus:border-[#8fd0ce]";
  const describe = (f: Field) => (field === f ? `${id}-error` : undefined);

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>
            Name <span className={hint}>(required)</span>
          </label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required aria-invalid={field === "name" || undefined} aria-describedby={describe("name")} className={cn(input, "h-[52px]")} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>
            Email <span className={hint}>(required)</span>
          </label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" required aria-invalid={field === "email" || undefined} aria-describedby={describe("email")} className={cn(input, "h-[52px]")} />
        </div>
      </div>

      <fieldset aria-describedby={describe("journey")}>
        <legend className={label}>
          I am a <span className={hint}>(optional)</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-x-6">
          {audiences.map((a) => (
            <label key={a.value} className="flex min-h-11 cursor-pointer items-center gap-3 font-sans text-[0.98rem] text-ink">
              <input type="radio" name="journey" value={a.value} defaultChecked={a.value === defaultAudience} className="size-5 shrink-0 cursor-pointer accent-[var(--btn-bg)]" />
              {a.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${id}-message`} className={label}>
          Message <span className={hint}>(required)</span>
        </label>
        <textarea id={`${id}-message`} name="message" rows={6} required aria-invalid={field === "message" || undefined} aria-describedby={describe("message")} className={cn(input, "min-h-40 py-3 leading-relaxed")} />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p id={`${id}-error`} role="alert" className="font-sans text-[0.95rem] font-bold text-error">
          {error}
        </p>
      )}

      <div>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary">
          {status === "sending" ? "Sending" : "Send message"}
          {status === "sending" && <LoaderCircle aria-hidden="true" strokeWidth={2} className="size-4 animate-spin" />}
        </button>
      </div>
    </form>
  );
}
