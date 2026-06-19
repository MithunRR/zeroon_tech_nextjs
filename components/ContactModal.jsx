"use client";

import { useEffect, useState } from "react";
import { contact, serviceOptions } from "@/lib/siteData";

export default function ContactModal({ open, onClose }) {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [message, setMessage] = useState("");

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch(contact.formspreeAction, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        setMessage("Thank you! Your message has been sent. We'll be in touch soon.");
        form.reset();
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus("error");
        setMessage(
          data?.errors?.map((x) => x.message).join(", ") ||
            "Oops! Something went wrong. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setMessage("Oops! Something went wrong. Please try again.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[1050] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact form"
    >
      <div
        className="glass relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl bg-surface-800/95 shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-brand hover:text-white"
        >
          <i className="bx bx-x text-2xl" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div
            className="hidden min-h-[300px] bg-cover bg-center lg:col-span-4 lg:block"
            style={{ backgroundImage: "url(/img/c2.jpg)" }}
          />
          <div className="lg:col-span-8">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-2 lg:p-12">
              <div className="lg:col-span-2">
                <h1 className="text-3xl">Get in Touch</h1>
                <p>
                  Ready to transform your business with smart software? Contact us for a free
                  consultation!
                </p>
              </div>

              <div>
                <label htmlFor="firstName" className="mb-1 block text-sm font-medium text-white/90">
                  First name
                </label>
                <input
                  type="text"
                  name="first_name"
                  id="firstName"
                  placeholder="John"
                  required
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="mb-1 block text-sm font-medium text-white/90">
                  Last name
                </label>
                <input
                  type="text"
                  name="last_name"
                  id="lastName"
                  placeholder="Doe"
                  required
                  className="form-input"
                />
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="userEmail" className="mb-1 block text-sm font-medium text-white/90">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  id="userEmail"
                  placeholder="johndoe@example.com"
                  required
                  className="form-input"
                />
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="userPhone" className="mb-1 block text-sm font-medium text-white/90">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="userPhone"
                  placeholder="+91 98765 43210"
                  required
                  className="form-input"
                />
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="serviceInterest" className="mb-1 block text-sm font-medium text-white/90">
                  Service Interest
                </label>
                <select
                  name="service_interest"
                  id="serviceInterest"
                  required
                  defaultValue=""
                  className="form-input"
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label htmlFor="userMessage" className="mb-1 block text-sm font-medium text-white/90">
                  Tell us about your project
                </label>
                <textarea
                  name="message"
                  id="userMessage"
                  rows={4}
                  placeholder="I'm interested in learning more about your services..."
                  required
                  className="form-input"
                />
              </div>

              {/* Formspree honeypot spam protection */}
              <input type="text" name="_gotcha" className="hidden" tabIndex={-1} aria-hidden="true" />
              {/* Custom email subject */}
              <input type="hidden" name="_subject" value="New Contact from ZeroOn Tech Website" />

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn btn-brand disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
                {message && (
                  <p
                    className={`mt-3 ${status === "success" ? "text-brand" : "text-red-600"}`}
                  >
                    {message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
