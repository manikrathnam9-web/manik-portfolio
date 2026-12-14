"use client";

import { Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";
import { ContactForm } from "@/components/contact-form";
import { ResumeDownload } from "@/components/resume-download";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    let success = false;
    try {
      await navigator.clipboard.writeText(portfolio.email);
      success = true;
    } catch {
      const fallback = document.createElement("textarea");
      fallback.value = portfolio.email;
      fallback.setAttribute("readonly", "");
      fallback.style.position = "fixed";
      fallback.style.opacity = "0";
      document.body.append(fallback);
      fallback.select();
      success = document.execCommand("copy");
      fallback.remove();
    }
    setCopied(success);
    if (success) window.setTimeout(() => setCopied(false), 2200);
  }

  const githubUrl = portfolio.socialLinks.find((l) => l.label === "GitHub")?.url ?? "#";
  const linkedinUrl = portfolio.socialLinks.find((l) => l.label === "LinkedIn")?.url ?? "#";

  return (
    <section className="section-wrap section-block" id="contact">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Let’s Build Something Intelligent."
          note={portfolio.contactNote}
        />
      </Reveal>

      <div className="contact-grid">
        <Reveal className="space-y-5" delay={60}>
          <div className="glass-card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-purple-400/35 bg-purple-500/15 text-purple-300">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Direct Email</p>
                <a className="break-all text-base font-bold text-slate-50 hover:text-cyan-300" href={`mailto:${portfolio.email}`}>
                  {portfolio.email}
                </a>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 text-xs text-slate-300">
              <Phone size={14} className="text-cyan-400" />
              <a className="hover:text-cyan-300" href={`tel:${portfolio.phone}`}>
                {portfolio.phone}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <button
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300 cursor-pointer"
                onClick={copyEmail}
                type="button"
              >
                {copied ? <Check size={14} className="text-cyan-400" /> : <Copy size={14} />}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>

              <a
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-purple-400/40 hover:text-purple-200"
                href={githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>

              <a
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                href={linkedinUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="glass-card flex flex-wrap items-center justify-between gap-4 p-6">
            <div>
              <p className="text-sm font-bold text-slate-100">Need my full resume?</p>
              <p className="text-xs text-slate-400">PDF · Education, ML experience & projects</p>
            </div>
            <ResumeDownload />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
