"use client";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Arrow } from "../components/editorial";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjglpjgo";
type SubmitStatus = "idle" | "submitting" | "success" | "error";
export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const submitting = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true; setStatus("submitting");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, { method: "POST", body: formData, headers: { Accept: "application/json" }, signal: controller.signal });
      if (!response.ok) { setStatus("error"); return; }
      form.reset(); setStatus("success");
    } catch { setStatus("error"); }
    finally { window.clearTimeout(timeout); submitting.current = false; }
  }
  if (status === "success") return <div className="inquiry-success" ref={successRef} tabIndex={-1} role="status"><span className="eyebrow">Inquiry received</span><h2>Thank you.<br /><em>Let&apos;s make a moment.</em></h2><p>Your event details have been sent. Noah will follow up directly with availability and next steps.</p><button type="button" className="text-link" onClick={() => setStatus("idle")}>Inquire about another event <Arrow /></button></div>;
  return <form className="inquiry-form" action={FORMSPREE_ENDPOINT} method="POST" onSubmit={handleSubmit} aria-busy={status === "submitting"}>
    <input type="hidden" name="_subject" value="New availability inquiry | Noah Yahney" /><div className="honeypot" aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div><p className="form-required-note">Fields marked <span aria-hidden="true">*</span> are required.</p>
    <fieldset disabled={status === "submitting"}><legend><span>01</span> A little about you</legend><div className="field-grid"><label className="form-field">Your name <span className="required-mark" aria-hidden="true">*</span><input name="name" required autoComplete="name" placeholder="First and last name" maxLength={150} /></label><label className="form-field">Email <span className="required-mark" aria-hidden="true">*</span><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" maxLength={254} /></label><label className="form-field field-full">Phone <span className="optional">Optional</span><input name="phone" type="tel" autoComplete="tel" placeholder="The best number to reach you" maxLength={40} /></label></div></fieldset>
    <fieldset disabled={status === "submitting"}><legend><span>02</span> The occasion</legend><div className="field-grid"><label className="form-field">Event date <span className="optional">If known</span><input name="event_date" type="date" /></label><label className="form-field">Location <span className="required-mark" aria-hidden="true">*</span><input name="event_location" required autoComplete="address-level2" placeholder="City or venue" maxLength={250} /></label><label className="form-field">Event type <span className="required-mark" aria-hidden="true">*</span><select name="event_type" required defaultValue=""><option value="" disabled>What are you planning?</option><option>Corporate event</option><option>Private event</option><option>Wedding</option><option>Cocktail hour</option><option>Bar or bat mitzvah</option><option>Holiday party</option><option>School or teen event</option><option>Other</option></select></label><label className="form-field">Estimated guests <span className="optional">If known</span><input name="estimated_guest_count" type="number" min="1" step="1" inputMode="numeric" placeholder="An estimate is perfect" /></label><label className="form-field field-full">Anything I should know? <span className="optional">Optional</span><textarea name="message" rows={3} maxLength={6000} placeholder="The occasion, your guests, what you're imagining..." /></label></div></fieldset>
    <button className="button button-dark inquiry-submit" type="submit" disabled={status === "submitting"}>{status === "submitting" ? "Checking in with Noah..." : "Check availability"}<Arrow /></button><p className="form-note">Your details go directly to Noah to discuss your event.</p><div className="form-status" aria-live="polite">{status === "error" ? <p role="alert">We couldn&apos;t confirm your inquiry. Your details are still here. Please try again, or <a href="mailto:noahyahney@gmail.com">email Noah directly</a>.</p> : null}</div>
  </form>;
}
