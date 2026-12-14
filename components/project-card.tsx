"use client";

import { ArrowUpRight, BookOpen, Github } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectVisual } from "@/components/project-visual";

export function ProjectCard({
  project,
  onOpenDetails,
}: {
  project: Project;
  onOpenDetails: (project: Project) => void;
}) {
  return (
    <article className="project-card">
      <ProjectVisual highlight={project.highlight} number={project.number} type={project.visualType} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
              {project.category}
            </span>
            <h3 className="mt-1 text-lg font-bold leading-snug text-slate-50">{project.name}</h3>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-300">{project.description}</p>

        <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              className="rounded-md border border-white/10 bg-[#080B14]/70 px-2.5 py-1 text-[11px] font-medium text-slate-200"
              key={tech}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-4">
          <button
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 transition-colors hover:text-cyan-300 cursor-pointer"
            onClick={() => onOpenDetails(project)}
            type="button"
          >
            <BookOpen size={14} />
            <span>Case Study</span>
          </button>

          <div className="flex items-center gap-2">
            {project.repositoryUrl ? (
              <a
                aria-label={`View ${project.name} on GitHub`}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-purple-400/50 hover:text-white"
                href={project.repositoryUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Github size={15} />
              </a>
            ) : (
              <span
                aria-label="Repository not linked yet"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/8 bg-white/[0.02] text-slate-600"
                title="Repository URL can be added in data/portfolio.ts"
              >
                <Github size={15} />
              </span>
            )}

            {project.demoUrl && (
              <a
                aria-label={`View ${project.name} live demo`}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                href={project.demoUrl}
                rel="noreferrer"
                target="_blank"
              >
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
