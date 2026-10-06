"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import GlassButton from "@/components/buttons/GlassButton";

declare global {
  interface Window {
    grecaptcha?: {
      enterprise?: {
        ready: (callback: () => void) => void;
        execute: (siteKey: string, options: { action: string }) => Promise<string>;
      };
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SUMMIT_KEY;
const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_SUMMIT_APPS_SCRIPT_URL;
const RECAPTCHA_ACTION = "summit_contact";
const MAX_MESSAGE_LENGTH = 1000;

const INPUT_CLASS =
  "contact-input w-full rounded-xl border border-glass-brd bg-glass px-4 py-3.5 text-base font-normal text-paper transition-colors placeholder:text-paper/60 hover:border-paper/40 focus:border-paper focus:outline-none disabled:opacity-60";
const LABEL_CLASS = "flex flex-col gap-2 text-sm font-normal text-paper";

function getRecaptchaToken(siteKey: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const recaptcha = window.grecaptcha?.enterprise;
    if (!recaptcha) {
      reject(new Error("reCAPTCHA unavailable"));
      return;
    }

    const timeout = window.setTimeout(() => reject(new Error("reCAPTCHA timed out")), 15_000);
    recaptcha.ready(async () => {
      try {
        resolve(await recaptcha.execute(siteKey, { action: RECAPTCHA_ACTION }));
      } catch (error) {
        reject(error);
      } finally {
        window.clearTimeout(timeout);
      }
    });
  });
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [captchaStatus, setCaptchaStatus] = useState<"loading" | "ready" | "error">("loading");
  const [messageLength, setMessageLength] = useState(0);
  const submitting = useRef(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const isConfigured = Boolean(SITE_KEY && APPS_SCRIPT_URL);
  const isSending = status === "sending";
  const unavailable = !isConfigured || captchaStatus === "error";

  useEffect(() => {
    if (status === "error" || status === "success") feedbackRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!SITE_KEY || !APPS_SCRIPT_URL || submitting.current || captchaStatus !== "ready") return;

    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const company = String(fields.get("company") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    submitting.current = true;
    setStatus("sending");

    try {
      const recaptchaToken = await getRecaptchaToken(SITE_KEY);
      const response = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        // Apps Script accepts JSON as plain text without a CORS preflight.
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name, email, company, message, recaptchaToken }),
        signal: AbortSignal.timeout(25_000),
      });

      if (!response.ok) throw new Error("Contact request failed");
      const result: unknown = await response.json();
      if (!result || typeof result !== "object" || !("ok" in result) || result.ok !== true) {
        throw new Error("Contact request rejected");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  return (
    <div className="contact-panel rounded-2xl border border-glass-brd bg-glass p-6 backdrop-blur-[16px] backdrop-saturate-[1.6] sm:p-8">
      {isConfigured && (
        <Script
          id="summit-recaptcha"
          src={`https://www.google.com/recaptcha/enterprise.js?render=${SITE_KEY}`}
          strategy="afterInteractive"
          onReady={() => setCaptchaStatus(window.grecaptcha?.enterprise ? "ready" : "error")}
          onError={() => setCaptchaStatus("error")}
        />
      )}

      {status === "success" ? (
        <div ref={feedbackRef} tabIndex={-1} role="status" className="space-y-4 py-6 focus:outline-none">
          <h3 className="text-2xl font-normal">Message sent</h3>
          <p className="text-base leading-relaxed text-paper/80">
            Thanks for getting in touch. The NORSTEC team will reply by email.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} aria-label="Contact SUMMIT" aria-busy={isSending}>
          <fieldset disabled={isSending} className="space-y-5">
            <div className="grid gap-5 lg:grid-cols-2">
              <label htmlFor="contact-name" className={LABEL_CLASS}>
                Full name
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  className={INPUT_CLASS}
                />
              </label>
              <label htmlFor="contact-email" className={LABEL_CLASS}>
                Email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  className={INPUT_CLASS}
                />
              </label>
            </div>
            <label htmlFor="contact-company" className={LABEL_CLASS}>
              Company (optional)
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                maxLength={160}
                className={INPUT_CLASS}
              />
            </label>
            <label htmlFor="contact-message" className={LABEL_CLASS}>
              Message
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={MAX_MESSAGE_LENGTH}
                onChange={(event) => setMessageLength(event.currentTarget.value.length)}
                aria-describedby="contact-message-count"
                rows={5}
                className={`${INPUT_CLASS} min-h-36 resize-y`}
              />
              <span id="contact-message-count" className="self-end text-sm tabular-nums text-paper/80">
                <span className="sr-only">Message characters: </span>
                {messageLength}/{MAX_MESSAGE_LENGTH}
              </span>
            </label>
          </fieldset>

          <div className="mt-6 space-y-4">
            <GlassButton
              type="submit"
              disabled={isSending || unavailable || captchaStatus !== "ready"}
              className="w-full justify-center sm:w-auto"
              aria-describedby="contact-feedback"
              showArrow={!isSending}
            >
              {isSending ? "Sending…" : isConfigured && captchaStatus === "loading" ? "Loading form…" : "Send message"}
            </GlassButton>
            <div id="contact-feedback" ref={feedbackRef} tabIndex={-1} aria-live="polite" aria-atomic="true" className="focus:outline-none">
              {status === "error" ? (
                <p role="alert" className="text-sm leading-relaxed text-pink">
                  We couldn’t confirm your message was sent. Check your details and try again, or email{" "}
                  <a href="mailto:bedrift@norstec.no" className="contact-link underline underline-offset-4">
                    bedrift@norstec.no
                  </a>.
                </p>
              ) : null}
            </div>
            <p className="text-sm leading-relaxed text-paper/70">
              This form is protected by reCAPTCHA. Google’s{" "}
              <a href="https://policies.google.com/privacy" className="contact-link underline underline-offset-4">Privacy Policy</a> and{" "}
              <a href="https://policies.google.com/terms" className="contact-link underline underline-offset-4">Terms of Service</a> apply.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
