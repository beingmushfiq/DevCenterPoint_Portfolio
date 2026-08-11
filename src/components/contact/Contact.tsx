"use client";

import { useState, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type FormState = "idle" | "sending" | "sent" | "error";

const ENGAGEMENT_TYPES = [
  "Product build — from scratch",
  "Feature development on existing system",
  "Architecture & technical consulting",
  "AI / data pipeline integration",
  "Enterprise platform (ERP / CRM / Fleet)",
  "Healthcare system",
  "Other",
];

export default function Contact() {
  const sectionRef = useScrollReveal<HTMLElement>();
  const [formState, setFormState] = useState<FormState>("idle");
  const [type, setType] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState === "sending" || formState === "sent") return;

    setFormState("sending");

    // Simulate send — swap for real endpoint / form service
    await new Promise((r) => setTimeout(r, 1400));
    setFormState("sent");
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding"
      style={{ backgroundColor: "var(--cf-bg)" }}
      aria-labelledby="contact-headline"
    >
      <div className="container-site">

        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20" style={{ marginBottom: "4.5rem" }}>
          <div className="lg:col-span-7">
            <div
              data-reveal
              className="text-label"
              style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", marginBottom: "1.5rem" }}
            >
              START A CONVERSATION
            </div>
            <h2
              id="contact-headline"
              data-reveal
              className="text-display-xl"
              style={{ transitionDelay: "60ms", color: "var(--cf-text)" }}
            >
              LET&apos;S BUILD
              <br />
              SOMETHING
              <br />
              <span
                style={{
                  WebkitTextStroke: "1.5px var(--cf-input-border)",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                  display: "block",
                }}
              >
                SERIOUS.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <p
              data-reveal
              className="text-body"
              style={{ color: "var(--cf-text-dim)", transitionDelay: "120ms" }}
            >
              No intake form theatrics. If you have a real problem that needs
              a real technical solution, tell us about it.
            </p>
          </div>
        </div>

        {/* ─── Form + Direct contact ─── */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Form */}
          <div
            data-reveal
            className="lg:col-span-7"
            style={{ transitionDelay: "100ms" }}
          >
            {formState === "sent" ? (
              <div
                style={{
                  paddingTop: "3rem",
                  paddingBottom: "3rem",
                  borderTop: "1px solid var(--cf-border)",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "var(--dcp-blue)",
                    marginBottom: "1.5rem",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.035em",
                    color: "var(--cf-text)",
                    marginBottom: "1rem",
                    lineHeight: 1.05,
                  }}
                >
                  MESSAGE RECEIVED.
                </h3>
                <p className="text-body" style={{ color: "var(--cf-text-dim)" }}>
                  We&apos;ll respond within 24 hours.
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                style={{ borderTop: "1px solid var(--cf-border)", paddingTop: "2.5rem" }}
              >
                <div className="grid grid-cols-2 gap-x-8 gap-y-10">

                  {/* Name */}
                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="contact-name"
                      className="text-label"
                      style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", display: "block", marginBottom: "0.875rem" }}
                    >
                      FULL NAME
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="form-input-base"
                      placeholder="Aayan Ahmed"
                      aria-required="true"
                    />
                  </div>

                  {/* Email */}
                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="contact-email"
                      className="text-label"
                      style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", display: "block", marginBottom: "0.875rem" }}
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="form-input-base"
                      placeholder="you@company.com"
                      aria-required="true"
                    />
                  </div>

                  {/* Engagement type */}
                  <div className="col-span-2">
                    <label
                      className="text-label"
                      style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", display: "block", marginBottom: "0.875rem" }}
                    >
                      TYPE OF ENGAGEMENT
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {ENGAGEMENT_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setType(t === type ? "" : t)}
                          aria-pressed={type === t}
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.6875rem",
                            fontWeight: 500,
                            letterSpacing: "0.01em",
                            padding: "0.4375rem 0.875rem",
                            border: "1px solid",
                            borderRadius: "1px",
                            background: "none",
                            cursor: "none",
                            transition: "border-color 0.2s ease, color 0.2s ease",
                            borderColor: type === t ? "rgba(46,74,249,0.7)" : "var(--cf-input-border)",
                            color: type === t ? "rgba(46,74,249,0.9)" : "var(--cf-text-muted)",
                          }}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="engagement_type" value={type} />
                  </div>

                  {/* Message */}
                  <div className="col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="text-label"
                      style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", display: "block", marginBottom: "0.875rem" }}
                    >
                      DESCRIBE WHAT YOU&apos;RE BUILDING
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      className="form-input-base"
                      style={{ resize: "none" }}
                      placeholder="Tell us about the product, the problem, the scale — whatever helps us understand the work."
                      aria-required="true"
                    />
                  </div>

                  {/* Submit */}
                  <div className="col-span-2">
                    <button
                      type="submit"
                      disabled={formState === "sending"}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.875rem",
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "none",
                      }}
                      aria-label="Submit contact form"
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)",
                          fontWeight: 800,
                          letterSpacing: "-0.035em",
                          color: formState === "sending" ? "var(--cf-text-muted)" : "var(--cf-text)",
                          lineHeight: 1,
                          transition: "color 0.3s ease",
                        }}
                      >
                        {formState === "sending" ? "SENDING..." : "SEND MESSAGE"}
                      </span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "2.5rem",
                          height: "2.5rem",
                          borderRadius: "50%",
                          border: "1px solid var(--cf-input-border)",
                          color: "var(--cf-text-muted)",
                          fontSize: "1.0625rem",
                          transition: "border-color 0.3s ease, color 0.3s ease",
                        }}
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* ── Direct contact panel ── */}
          <div
            data-reveal
            className="lg:col-span-5"
            style={{ transitionDelay: "180ms" }}
          >
            <div
              style={{
                borderTop: "1px solid var(--cf-border)",
                paddingTop: "2.5rem",
              }}
            >
              <p
                className="text-label"
                style={{ fontSize: "0.5625rem", color: "var(--cf-text-muted)", marginBottom: "2rem" }}
              >
                DIRECT CONTACT
              </p>

              <div className="flex flex-col gap-6">

                <div>
                  <p
                    className="text-label"
                    style={{ fontSize: "0.5625rem", color: "rgba(166,172,184,0.25)", marginBottom: "0.5rem" }}
                  >
                    EMAIL
                  </p>
                  <a
                    href="mailto:contact@devcenterpoint.com"
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "1rem",
                      fontWeight: 500,
                      color: "var(--cf-text-dim)",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "var(--cf-text)"; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "var(--cf-text-dim)"; }}
                  >
                    contact@devcenterpoint.com
                  </a>
                </div>

                <div
                  style={{
                    height: "1px",
                    background: "var(--cf-border)",
                  }}
                />

                <div>
                  <p
                    className="text-label"
                    style={{ fontSize: "0.5625rem", color: "rgba(166,172,184,0.25)", marginBottom: "0.5rem" }}
                  >
                    RESPONSE TIME
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "1rem",
                      fontWeight: 500,
                      color: "var(--cf-text-dim)",
                    }}
                  >
                    Within 24 hours
                  </p>
                </div>

                <div
                  style={{
                    height: "1px",
                    background: "var(--cf-border)",
                  }}
                />

                <div>
                  <p
                    className="text-label"
                    style={{ fontSize: "0.5625rem", color: "rgba(166,172,184,0.25)", marginBottom: "0.5rem" }}
                  >
                    TIMEZONE
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "1rem",
                      fontWeight: 500,
                      color: "var(--cf-text-dim)",
                    }}
                  >
                    DHAKA · UTC +6
                  </p>
                </div>

                <div
                  style={{
                    height: "1px",
                    background: "var(--cf-border)",
                  }}
                />

                {/* Availability indicator */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: "#22C55E",
                      boxShadow: "0 0 8px rgba(34,197,94,0.5)",
                      animation: "pulse 3s ease-in-out infinite",
                    }}
                    aria-hidden="true"
                  />
                  <p
                    className="text-label"
                    style={{ fontSize: "0.6875rem", color: "var(--cf-text-dim)" }}
                  >
                    Currently accepting new projects
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
      `}</style>
    </section>
  );
}
