"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "done">("idle");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    // No backend yet: wire this to your mailing provider (Mailchimp, Resend, ...).
    setStatus("done");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center border-b border-white/60 transition-colors focus-within:border-white">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "done") setStatus("idle");
          }}
          placeholder="Your email"
          className="min-h-14 w-full min-w-0 bg-transparent text-lg text-white outline-none placeholder:text-white/45"
        />
        <button
          type="submit"
          aria-label="Subscribe to the newsletter"
          className="mb-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#f5f5f5] text-[#0a0a0a] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ArrowRight className="size-5" strokeWidth={1.8} />
        </button>
      </div>

      <p
        aria-live="polite"
        className="mt-3 flex min-h-5 items-center gap-2 text-[13px] text-white/70"
      >
        {status === "done" ? (
          <>
            <Check className="size-4 text-[#e0525c]" strokeWidth={2} />
            Thank you, you&apos;re on the list.
          </>
        ) : (
          "No spam. Only new collections and drops."
        )}
      </p>
    </form>
  );
}
