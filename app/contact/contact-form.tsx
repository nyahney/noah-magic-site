"use client";

import { useRef, useState, type FormEvent } from "react";
import { record } from "../metrics";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjglpjgo";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const started = useRef(false);
  const sending = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);

  function onEdit() {
    if (!started.current) {
      started.current = true;
      record("Inquiry started");
    }
    if (status === "success") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    const form = event.currentTarget;
    const body = new FormData(form);
    setStatus("submitting");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body,
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Inquiry failed");
      form.reset();
      started.current = false;
      setStatus("success");
      record("Inquiry sent");
    } catch {
      setStatus("error");
      record("Inquiry failed");
    } finally {
      clearTimeout(timeout);
      sending.current = false;
      requestAnimationFrame(() => feedback.current?.focus());
    }
  }

  const busy = status === "submitting";
  return (
    <form id="inquiry" action={FORMSPREE_ENDPOINT} method="post" onSubmit={handleSubmit} onChange={onEdit}>
      <fieldset disabled={busy}>
        <legend className="sr-only">Event inquiry</legend>
        <label>
          Name
          <input name="name" required pattern=".*\S.*" autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Event date <span>(optional)</span>
          <input name="event_date" type="date" />
        </label>
        <label>
          Event location or city
          <input name="event_location" required pattern=".*\S.*" autoComplete="address-level2" />
        </label>
        <label>
          Event type
          <select name="event_type" required defaultValue="">
            <option value="" disabled>Select one</option>
            <option>Corporate event</option>
            <option>Wedding or cocktail hour</option>
            <option>Private party</option>
            <option>Bar or Bat Mitzvah</option>
            <option>Gala or fundraiser</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Guest count <span>(optional)</span>
          <input name="estimated_guest_count" type="number" min="1" inputMode="numeric" />
        </label>
        <label className="wide">
          Additional details <span>(optional)</span>
          <textarea name="message" rows={4} />
        </label>
        <button className="cta wide" type="submit">{busy ? "Sending…" : "Send Inquiry"}</button>
      </fieldset>
      <div role="status" ref={feedback} tabIndex={-1}>
        {busy && <span className="sr-only">Sending your inquiry…</span>}
        {status === "success" && <p>Thanks for getting in touch. Your inquiry has been sent. I’ll follow up by email with availability and next steps.</p>}
        {status === "error" && (
          <p>
            I couldn’t confirm your inquiry went through. Please try again or{" "}
            <a className="text-link" href="mailto:noahyahney@gmail.com">email me directly</a>.
          </p>
        )}
      </div>
    </form>
  );
}
