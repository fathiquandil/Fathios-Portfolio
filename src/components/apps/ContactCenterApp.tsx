
"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { OWNER_PROFILE } from "@/data/portfolio";

const PHONE_NUMBER = "+201066301858";
const DISPLAY_PHONE = "+20 10 6630 1858";

export function ContactCenterApp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "loading" }
    | { type: "success"; text: string }
    | { type: "error"; text: string; unconfigured?: boolean }
  >({ type: "idle" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (status.type === "loading") return;

    if (fullName.trim().length < 2) {
      setStatus({
        type: "error",
        text: "Full Name must be at least 2 characters.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (subject.trim().length < 3) {
      setStatus({
        type: "error",
        text: "Subject must be at least 3 characters.",
      });
      return;
    }

    if (message.trim().length < 10) {
      setStatus({
        type: "error",
        text: "Message must be at least 10 characters.",
      });
      return;
    }

    setStatus({ type: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, subject, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        configured?: boolean;
      };

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text: data.error || "Unable to transmit message.",
          unconfigured: data.configured === false,
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message || "Transmission delivered successfully.",
      });

      setFullName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network failure while contacting transmission endpoint.",
      });
    }
  };

  const mailtoHref = `mailto:${OWNER_PROFILE.email}?subject=${encodeURIComponent(
    subject || "Portfolio OS Inquiry"
  )}&body=${encodeURIComponent(
    `From: ${fullName} (${email})\n\n${message}`
  )}`;

  return (
    <div className="p-5 sm:p-6 grid gap-5 lg:grid-cols-5">
      {/* Left: Direct Contact Information */}
      <div className="lg:col-span-2 space-y-4">
        <div className="rounded-2xl border border-cyan-400/25 bg-slate-900/75 p-4 space-y-3">
          <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-400">
            DIRECT UPLINKS
          </p>

          <h2 className="text-lg font-bold text-white">
            Connect with Fathi
          </h2>

          <p className="text-xs text-slate-400 leading-relaxed">
            Available for software development inquiries, project
            collaborations, and technical conversations.
          </p>

          <div className="space-y-2.5 pt-2 font-mono text-xs">
            <a
              href={`mailto:${OWNER_PROFILE.email}`}
              className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-slate-200 transition hover:border-cyan-400/50"
            >
              <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
              <span className="truncate">{OWNER_PROFILE.email}</span>
            </a>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-slate-200 transition hover:border-emerald-400/50"
            >
              <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
              <span>{DISPLAY_PHONE}</span>
            </a>

            <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-slate-300">
              <MapPin className="h-4 w-4 shrink-0 text-emerald-300" />
              <span>{OWNER_PROFILE.location}</span>
            </div>

            <a
              href={OWNER_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-slate-200 transition hover:border-cyan-400/50"
            >
              <span className="inline-flex items-center gap-2.5">
                <FaGithub className="h-4 w-4 text-slate-200" />
                GitHub Profile
              </span>

              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>

            <a
              href={OWNER_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-slate-200 transition hover:border-cyan-400/50"
            >
              <span className="inline-flex items-center gap-2.5">
                <FaLinkedin className="h-4 w-4 text-cyan-300" />
                LinkedIn Profile
              </span>

              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Right: Contact Form */}
      <div className="lg:col-span-3 rounded-2xl border border-cyan-400/25 bg-slate-900/70 p-5">
        <p className="font-mono text-[11px] tracking-[0.2em] text-emerald-400">
          ESTABLISH UPLINKS
        </p>

        <h2 className="mt-1 text-lg font-bold text-white">
          Send a Message
        </h2>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-fullname"
                className="mb-1 block font-mono text-[11px] text-slate-300"
              >
                Full Name
              </label>

              <input
                id="contact-fullname"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="h-10 w-full rounded-xl border border-slate-700 bg-slate-950/85 px-3 font-mono text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block font-mono text-[11px] text-slate-300"
              >
                Email Address
              </label>

              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-10 w-full rounded-xl border border-slate-700 bg-slate-950/85 px-3 font-mono text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1 block font-mono text-[11px] text-slate-300"
            >
              Subject
            </label>

            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Project inquiry or collaboration"
              className="h-10 w-full rounded-xl border border-slate-700 bg-slate-950/85 px-3 font-mono text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1 block font-mono text-[11px] text-slate-300"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950/85 p-3 font-mono text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {status.type === "success" && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-3 font-mono text-xs text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{status.text}</span>
            </div>
          )}

          {status.type === "error" && (
            <div className="space-y-2 rounded-xl border border-rose-400/40 bg-rose-500/15 p-3 font-mono text-xs text-rose-200">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{status.text}</span>
              </div>

              {status.unconfigured && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-[11px] text-cyan-200 hover:bg-cyan-500/25"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open in Default Email Client
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/50 bg-gradient-to-r from-cyan-500/25 to-emerald-500/25 font-mono text-xs font-bold tracking-wider text-white transition hover:border-cyan-300 hover:from-cyan-500/35 hover:to-emerald-500/35 disabled:opacity-50 cursor-pointer"
          >
            {status.type === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                TRANSMITTING...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                INITIATE TRANSMISSION
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
