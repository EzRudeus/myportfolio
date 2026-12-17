"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useMemo, useState } from "react";
import { Send, Sparkles } from "lucide-react";

import { INQUIRY_WORD_LIMIT, countWords } from "@/lib/inquiry";

type InquiryStatus = "idle" | "sending" | "success" | "error";

type InquiryState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

const initialState: InquiryState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function InquiryForm() {
  const [state, setState] = useState<InquiryState>(initialState);
  const [status, setStatus] = useState<InquiryStatus>("idle");
  const [notice, setNotice] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);

  const wordCount = useMemo(() => countWords(state.message), [state.message]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.currentTarget;

    setStatus("idle");
    setFieldError(null);
    setNotice("");

    if (name === "message") {
      setState((current) => ({
        ...current,
        message: value,
      }));
      return;
    }

    setState((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (wordCount > INQUIRY_WORD_LIMIT) {
      setStatus("error");
      setFieldError(`Message must be ${INQUIRY_WORD_LIMIT} words or fewer.`);
      return;
    }

    setStatus("sending");
    setFieldError(null);
    setNotice("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(state),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        field?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFieldError(data.error ?? null);
        setNotice(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setState(initialState);
      setStatus("success");
      setNotice("Inquiry sent. I'll see it in Discord.");
    } catch {
      setStatus("error");
      setNotice("Network error. Please try again in a moment.");
    }
  };

  return (
    <section className="relative mt-5 overflow-hidden border-y border-white/8 bg-white/[0.012] px-4 py-4 sm:px-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-[0.44rem] uppercase tracking-[0.16em] text-white/42">
            Inquiry
          </p>
          <p className="mt-1 max-w-[26rem] text-[0.68rem] leading-6 text-muted">
            Send the project brief here. I keep it short, focused, and capped at 100 words.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 font-display text-[0.38rem] uppercase tracking-[0.16em] text-white/68">
          <Sparkles className="h-3 w-3" />
          Live
        </span>
      </div>

      <form className="mt-4 grid gap-3" onSubmit={handleSubmit}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5">
            <span className="font-display text-[0.38rem] uppercase tracking-[0.16em] text-white/40">
              Name
            </span>
            <input
              name="name"
              value={state.name}
              onChange={handleChange}
              required
              autoComplete="name"
              className="h-10 rounded-[13px_9px_13px_8px] border border-white/10 bg-white/[0.03] px-3 text-[0.72rem] text-white outline-none transition placeholder:text-white/24 focus:border-white/24 focus:bg-white/[0.05]"
              placeholder="Your name"
            />
          </label>

          <label className="grid gap-1.5">
            <span className="font-display text-[0.38rem] uppercase tracking-[0.16em] text-white/40">
              Phone
            </span>
            <input
              name="phone"
              value={state.phone}
              onChange={handleChange}
              required
              autoComplete="tel"
              inputMode="tel"
              className="h-10 rounded-[13px_9px_13px_8px] border border-white/10 bg-white/[0.03] px-3 text-[0.72rem] text-white outline-none transition placeholder:text-white/24 focus:border-white/24 focus:bg-white/[0.05]"
              placeholder="+91 98..."
            />
          </label>
        </div>

        <label className="grid gap-1.5">
          <span className="font-display text-[0.38rem] uppercase tracking-[0.16em] text-white/40">
            Email
          </span>
          <input
            name="email"
            value={state.email}
            onChange={handleChange}
            required
            autoComplete="email"
            inputMode="email"
            className="h-10 rounded-[13px_9px_13px_8px] border border-white/10 bg-white/[0.03] px-3 text-[0.72rem] text-white outline-none transition placeholder:text-white/24 focus:border-white/24 focus:bg-white/[0.05]"
            placeholder="name@email.com"
          />
        </label>

        <label className="grid gap-1.5">
          <span className="flex items-center justify-between font-display text-[0.38rem] uppercase tracking-[0.16em] text-white/40">
            <span>Message</span>
            <span className={wordCount > INQUIRY_WORD_LIMIT ? "text-red-300" : "text-white/32"}>
              {wordCount}/{INQUIRY_WORD_LIMIT}
            </span>
          </span>
          <textarea
            name="message"
            value={state.message}
            onChange={handleChange}
            required
            rows={4}
            className="min-h-[6.2rem] resize-none rounded-[15px_10px_15px_8px] border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[0.72rem] text-white outline-none transition placeholder:text-white/24 focus:border-white/24 focus:bg-white/[0.05]"
            placeholder="Tell me what you need, your goals, and any deadline."
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-3">
          <p
            role="status"
            aria-live="polite"
            className={`max-w-[22rem] text-[0.62rem] leading-6 ${fieldError ? "text-red-300" : "text-muted"}`}
          >
            {fieldError || notice || "Discord gets the message instantly after submit."}
          </p>

          <button
            type="submit"
            disabled={status === "sending"}
            className="pixel-button h-9 min-w-[8.5rem] justify-between px-4 py-0 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "sending" ? "Sending..." : status === "success" ? "Sent" : "Send brief"}
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </section>
  );
}

