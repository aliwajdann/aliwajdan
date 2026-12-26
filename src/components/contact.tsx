"use client";

import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { contact } from "@/app/lib/contact";

type FormState = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<FormState>("idle");
  const [copyStatus, setCopyStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Unable to send inquiry");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email.label);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Couldn’t copy. You can select the email address.");
    }
  }

  return (
    <>
      <button className="portfolio-button contact-cta" type="button" ref={trigger} onClick={() => dialog.current?.showModal()}>
        Start a project <ArrowUpRight size={20} aria-hidden="true" />
      </button>
      <div className="contact-email">
        <a href={contact.email.link.href}>{contact.email.label}</a>
        <button className="copy-email" type="button" aria-label="Copy email address" onClick={copyEmail}>
          {copyStatus === "Email copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        </button>
        <span className="copy-feedback" role="status">{copyStatus}</span>
      </div>
      <dialog ref={dialog} className="contact-dialog" aria-labelledby="contact-dialog-title" onClose={() => {
        trigger.current?.focus({ preventScroll: true });
      }} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div className="contact-dialog-content">
          <div className="dialog-header">
            <h2 id="contact-dialog-title">Start a project</h2>
            <button className="dialog-close" type="button" aria-label="Close contact form" onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
          </div>
          <form className="contact-form" onSubmit={submit} aria-busy={status === "sending"}>
            <label>Name<input required name="name" autoComplete="name" maxLength={120} placeholder="Your name" autoFocus /></label>
            <label>Email<input required name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" /></label>
            <label>Project type<input required name="subject" maxLength={150} placeholder="Shopify store, custom website…" /></label>
            <label>Project details<textarea required name="message" rows={4} maxLength={5000} placeholder="Tell me what you’d like to build." /></label>
            {status === "sent" && <p className="form-feedback" role="status">Thanks, I received your inquiry.</p>}
            {status === "error" && <p className="form-feedback form-error" role="alert">Your message couldn’t be sent. Please try again or <a href={contact.email.link.href}>email me directly</a>.</p>}
            <button className="portfolio-button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send inquiry"} <ArrowUpRight size={18} aria-hidden="true" /></button>
          </form>
        </div>
      </dialog>
    </>
  );
}
