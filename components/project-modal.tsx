"use client";

import { ArrowUpRight, CheckCircle2, Clock, Github, Terminal, X } from "lucide-react";
import { useEffect } from "react";
import type { Project } from "@/data/portfolio";

export function ProjectModal({
  project,
  onClose,
  onOpenLocalGuide,
}: {
  project: Project | null;
  onClose: () => void;
  onOpenLocalGuide?: (project: Project) => void;
}) {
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

  if (!project) return null;

  return (
    <div
      aria-labelledby="case-study-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border-purple-500/35 bg-[#0B101E] p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          aria-label="Close case study"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>

        <div className="flex flex-wrap items-center gap-2.5 pr-10">
          <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-[11px] font-semibold text-purple-200">
            {project.category}
          </span>
          {project.highlight && (
            <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold text-cyan-300">
              {project.highlight}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl" id="case-study-title">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#111827]/70 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">Problem Statement</h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{project.problem}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#111827]/70 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Solution Architecture</h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{project.solution}</p>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Key Features</h4>
          <ul className="mt-3 space-y-2">
            {project.features.map((feature) => (
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300" key={feature}>
                <CheckCircle2 aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-cyan-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Technology Stack</h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200"
                key={tech}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {project.repositoryUrl ? (
            <a className="btn-primary" href={project.repositoryUrl} rel="noreferrer" target="_blank">
              <Github size={16} />
              <span>View on GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-slate-400">
              <Github size={15} />
              <span>GitHub repository link not published yet</span>
            </span>
          )}

          {project.localRunGuide && onOpenLocalGuide && (
            <button
              className="btn-secondary cursor-pointer"
              onClick={() => {
                onClose();
                onOpenLocalGuide(project);
              }}
              type="button"
            >
              <Terminal size={15} />
              <span>Run Locally</span>
            </button>
          )}

          {project.demoUrl ? (
            <a className="btn-secondary" href={project.demoUrl} rel="noreferrer" target="_blank">
              <span>Live Demo</span>
              <ArrowUpRight size={15} />
            </a>
          ) : project.demoNote ? (
            <span className="inline-flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-xs text-amber-200">
              <Clock size={14} />
              <span>{project.demoNote}</span>
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
