
"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import emailjs from "@emailjs/browser";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  function updateValue(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FormErrors = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (values.message.trim().length < 10) {
      nextErrors.message = "Add at least 10 characters.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please check the highlighted fields.");
      return;
    }

    setIsSending(true);
    setStatus("");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          time: new Date().toLocaleString(),
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );

      setStatus("Message sent successfully! I'll get back to you soon.");
      setValues({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("Message could not be sent. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form
      className="glass-card flex flex-col gap-5 p-6 sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label
          className="flex flex-col gap-2 text-xs font-semibold text-slate-200"
          htmlFor="contact-name"
        >
          <span>Your Name</span>
          <input
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            autoComplete="name"
            className="form-input"
            id="contact-name"
            onChange={(event) => updateValue("name", event.target.value)}
            placeholder="Jane Smith"
            value={values.name}
          />
          {errors.name && (
            <small className="text-[11px] font-medium text-rose-400" id="name-error">
              {errors.name}
            </small>
          )}
        </label>

        <label
          className="flex flex-col gap-2 text-xs font-semibold text-slate-200"
          htmlFor="contact-email"
        >
          <span>Email Address</span>
          <input
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            autoComplete="email"
            className="form-input"
            id="contact-email"
            onChange={(event) => updateValue("email", event.target.value)}
            placeholder="jane@company.com"
            type="email"
            value={values.email}
          />
          {errors.email && (
            <small className="text-[11px] font-medium text-rose-400" id="email-error">
              {errors.email}
            </small>
          )}
        </label>
      </div>

      <label
        className="flex flex-col gap-2 text-xs font-semibold text-slate-200"
        htmlFor="contact-message"
      >
        <span>Message</span>
        <textarea
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={Boolean(errors.message)}
          className="form-input min-h-[140px] resize-y"
          id="contact-message"
          onChange={(event) => updateValue("message", event.target.value)}
          placeholder="Tell me about the role, project, or collaboration..."
          rows={5}
          value={values.message}
        />
        {errors.message && (
          <small className="text-[11px] font-medium text-rose-400" id="message-error">
            {errors.message}
          </small>
        )}
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button className="btn-primary" disabled={isSending} type="submit">
          <span>{isSending ? "Sending..." : "Send Message"}</span>
          <ArrowUpRight size={16} />
        </button>

        {status && (
          <p aria-live="polite" className="text-xs text-cyan-300">
            {status}
          </p>
        )}
      </div>
    </form>
  );
}

