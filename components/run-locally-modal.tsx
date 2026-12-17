"use client";

import { Check, Copy, ExternalLink, Github, ShieldAlert, Terminal, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Project } from "@/data/portfolio";

export function RunLocallyModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project || !project.localRunGuide) return null;
  const guide = project.localRunGuide;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const setupBlock = guide.setupCommands.join("\n");

  return (
    <div
      aria-labelledby="run-locally-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-cyan-400/35 bg-[#0B101E] p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          aria-label="Close local launch instructions"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>

        <div className="flex flex-wrap items-center gap-2.5 pr-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
            <Terminal size={12} />
            <span>Windows 10/11 Local Launch</span>
          </span>
          <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-[11px] font-semibold text-purple-200">
            Webcam &amp; Classroom Cameras
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl" id="run-locally-title">
          Run {project.name} Locally
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
          Launch natively on Windows over local HTTPS so OpenCV can access your built-in laptop webcam, external USB cameras, or authorized classroom IP/RTSP streams.
        </p>

        <div className="mt-5 rounded-xl border border-white/10 bg-[#111827]/70 p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">1. Prerequisites</h4>
          <ul className="mt-2 space-y-1 text-xs text-slate-300">
            {guide.prerequisites.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-[#111827]/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">2. Clone &amp; Run Setup</h4>
            <button
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-white cursor-pointer"
              onClick={() => copyText("setup", setupBlock)}
              type="button"
            >
              {copiedKey === "setup" ? <Check size={12} className="text-cyan-300" /> : <Copy size={12} />}
              <span>{copiedKey === "setup" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="mt-2.5 overflow-x-auto rounded-lg border border-white/10 bg-[#080B14] p-3 text-[11px] leading-relaxed text-cyan-200">
            <code>{setupBlock}</code>
          </pre>
          <p className="mt-2 text-[11px] text-slate-400">
            Then open <code>.env</code> and set strong <code>ADMIN_PASSWORD</code> and <code>KIOSK_PASSWORD</code> values.
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-[#111827]/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">3. Launch Local HTTPS Server</h4>
            <button
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:border-cyan-400/40 hover:text-white cursor-pointer"
              onClick={() => copyText("launch", guide.launchCommand)}
              type="button"
            >
              {copiedKey === "launch" ? <Check size={12} className="text-cyan-300" /> : <Copy size={12} />}
              <span>{copiedKey === "launch" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="mt-2.5 overflow-x-auto rounded-lg border border-white/10 bg-[#080B14] p-3 text-[11px] leading-relaxed text-purple-200">
            <code>{guide.launchCommand}</code>
          </pre>
          <p className="mt-2 text-[11px] text-slate-300">
            Open <span className="font-mono text-cyan-300">{guide.localUrl}</span> in Chrome or Edge.
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-500/10 p-4">
          <div className="flex items-start gap-2.5">
            <ShieldAlert size={16} className="mt-0.5 shrink-0 text-amber-300" />
            <div className="space-y-1.5 text-[11px] leading-relaxed text-slate-200">
              <p className="font-semibold text-amber-200">HTTPS &amp; Troubleshooting Notes</p>
              <p>{guide.httpsNote}</p>
              {guide.troubleshooting.map((tip) => (
                <p className="text-slate-300" key={tip}>• {tip}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
          <a className="btn-primary" href={project.repositoryUrl} rel="noreferrer" target="_blank">
            <Github size={16} />
            <span>Open Repository &amp; RUN_LOCALLY.md</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
