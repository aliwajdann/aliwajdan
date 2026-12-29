"use client";

import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { contact } from "@/app/lib/contact";
import { contactLimits, validateContactFields, type ContactFields } from "@/app/lib/contact-fields";

type FormState = { status: "idle" | "sending" | "sent" }
  | { status: "error"; message: string; field?: keyof ContactFields };

export default function Contact() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const sending = useRef(false);
  const [formState, setFormState] = useState<FormState>({ status: "idle" });
  const [copyStatus, setCopyStatus] = useState("");
  const { status } = formState;
  const invalidField = status === "error" ? formState.field : undefined;

  function fieldFeedback(field: keyof ContactFields) {
    return invalidField === field ? { "aria-invalid": true, "aria-describedby": "contact-form-error" } : {};
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const validation = validateContactFields(data);
    if (!("fields" in validation)) {
      setFormState({ status: "error", ...validation });
      (form.elements.namedItem(validation.field) as HTMLElement | null)?.focus();
      return;
    }
    if (data.botcheck) {
      setFormState({ status: "error", message: "Your inquiry couldn’t be submitted. Please try again," });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setFormState({ status: "error", message: "The contact form is temporarily unavailable. Please try again later," });
      return;
    }

    sending.current = true;
    setFormState({ status: "sending" });
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const { name, email, subject: projectType, message } = validation.fields;
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "New Portfolio Inquiry — Ali Wajdan",
          name,
          email,
          replyto: email,
          "Project type": projectType,
          message,
          botcheck: false,
        }),
        redirect: "error",
        signal: controller.signal,
      });
      if (response.status === 429) {
        setFormState({ status: "error", message: "Too many attempts. Wait a few minutes and try again," });
        return;
      }
      const result = response.ok ? await response.json() : null;
      if (result?.success !== true) throw new Error("Unable to send inquiry");
      form.reset();
      setFormState({ status: "sent" });
    } catch {
      setFormState({ status: "error", message: "I couldn’t confirm that your inquiry was sent. Please try again," });
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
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
          <form className="contact-form" onSubmit={submit} onInput={() => {
            if (status === "error" || status === "sent") setFormState({ status: "idle" });
          }}>
            <label>Name<input required name="name" autoComplete="name" maxLength={contactLimits.name} placeholder="Your name" autoFocus readOnly={status === "sending"} {...fieldFeedback("name")} /></label>
            <label>Email<input required name="email" type="email" autoComplete="email" maxLength={contactLimits.email} placeholder="you@company.com" readOnly={status === "sending"} {...fieldFeedback("email")} /></label>
            <label>Project type<input required name="subject" maxLength={contactLimits.subject} placeholder="Shopify store, custom website…" readOnly={status === "sending"} {...fieldFeedback("subject")} /></label>
            <label>Project details<textarea required name="message" rows={4} maxLength={contactLimits.message} placeholder="Tell me what you’d like to build." readOnly={status === "sending"} {...fieldFeedback("message")} /></label>
            <div hidden><input type="checkbox" name="botcheck" autoComplete="off" tabIndex={-1} /></div>
            <div className={status === "sent" ? "form-feedback form-success" : "contact-announcement"} role="status">
              {status === "sent" && <><Check size={18} aria-hidden="true" /> Thanks. Your inquiry was sent.</>}
              {status === "sending" && "Sending your inquiry."}
            </div>
            <div id="contact-form-error" className={status === "error" ? "form-feedback form-error" : "contact-announcement"} role="alert">
              {status === "error" && <>{formState.message}{!invalidField && <> or <a href={contact.email.link.href}>email me directly</a>.</>}</>}
            </div>
            <button className="portfolio-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send inquiry"} <ArrowUpRight size={18} aria-hidden="true" /></button>
          </form>
        </div>
      </dialog>
    </>
  );
}
