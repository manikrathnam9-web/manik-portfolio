"use client";

import { useMemo, useState } from "react";
import { portfolio, type Project, type ProjectCategory } from "@/data/portfolio";
import { ProjectCard } from "@/components/project-card";
import { ProjectModal } from "@/components/project-modal";
import { RunLocallyModal } from "@/components/run-locally-modal";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const filters: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Computer Vision",
  "Machine Learning & NLP",
  "AI & Agents",
  "Data Analytics",
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [localGuideProject, setLocalGuideProject] = useState<Project | null>(null);

  const projects = useMemo(
    () =>
      activeFilter === "All"
        ? portfolio.projects
        : portfolio.projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <section className="section-wrap section-block" id="projects">
      <Reveal>
        <SectionHeading
          eyebrow="Featured Work"
          title="AI, Machine Learning & Analytics Projects"
          note="Selected engineering builds spanning computer vision, predictive modeling, autonomous agents, NLP, and interactive BI."
        />
      </Reveal>

      <Reveal className="project-toolbar" delay={60}>
        <div aria-label="Filter projects by domain" className="filter-tabs" role="group">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={`filter-tab ${activeFilter === filter ? "filter-tab-active" : ""}`}
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <span className="text-xs font-medium text-slate-400">
          Showing {String(projects.length).padStart(2, "0")} of {String(portfolio.projects.length).padStart(2, "0")}
        </span>
      </Reveal>

      <div aria-live="polite" className="projects-grid">
        {projects.map((project, index) => (
          <Reveal className="flex" delay={(index % 3) * 75} key={project.id}>
            <ProjectCard
              onOpenDetails={setSelectedProject}
              onOpenLocalGuide={setLocalGuideProject}
              project={project}
            />
          </Reveal>
        ))}
      </div>

      <ProjectModal
        onClose={() => setSelectedProject(null)}
        onOpenLocalGuide={setLocalGuideProject}
        project={selectedProject}
      />
      <RunLocallyModal onClose={() => setLocalGuideProject(null)} project={localGuideProject} />
    </section>
  );
}
