"use client";

import { useState, type FormEvent } from "react";
import { submitInquiry } from "@/app/actions";
import { Arrow } from "@/components/Arrow";
import { contactEmail, inquiryLink } from "@/lib/contact";

const feedback = {
  sent: "Thanks for reaching out. Your message has been submitted.",
  invalid: "Check your name, email address, and message before trying again.",
  limited: "Too many attempts. Please try again in a few minutes or email us directly.",
  unavailable: "We couldn’t confirm your submission. Please try again or email us directly.",
};

export function Contact({ direct }: { direct: boolean }) {
  const [status, setStatus] = useState<keyof typeof feedback | "sending" | "idle">("idle");
  const pending = status === "sending";

  async function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!direct) {
      window.location.href = inquiryLink(data);
      return;
    }
    setStatus("sending");
    try {
      const result = await submitInquiry(data);
      if (result === "sent") form.reset();
      setStatus(result);
    } catch {
      setStatus("unavailable");
    }
  }

  return (
    <section className="band bg-white" id="contact">
      <div className="wrap split">
        <div>
          <div className="label">Contact</div>
          <h2 className="mt-5 mb-6">
            Let’s talk<span>.</span>
          </h2>
          <p>
            Have a project in mind or a problem you’re still figuring out? A few sentences about
            what you want to change are enough to get started. We’ll follow up by email.
          </p>
          <div className="mt-6 text-xl font-extrabold">
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
        </div>
        <form
          className="text-sm"
          method="post"
          onSubmit={compose}
          onInput={() => setStatus("idle")}
        >
          <fieldset className="space-y-5" disabled={pending}>
            <div aria-hidden="true" className="hidden">
              <label>
                Leave blank
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Email
              <input type="email" name="email" autoComplete="email" required maxLength={254} />
            </label>
            <label>
              Company (optional)
              <input name="company" autoComplete="organization" maxLength={120} />
            </label>
            <label>
              What can we help with?
              <textarea name="message" rows={4} required maxLength={1200} />
            </label>
            {!direct && (
              <p className="text-sm" id="delivery">
                Your email app will open with a draft for you to review and send.
              </p>
            )}
            <button
              type="submit"
              aria-describedby={direct ? undefined : "delivery"}
              className="button disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? "Sending…" : direct ? "Send message" : "Open email app"} <Arrow />
            </button>
          </fieldset>
          <div role="status" aria-live="polite">
            {status !== "idle" && status !== "sending" && (
              <p className="mt-4 text-base font-extrabold">{feedback[status]}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
