import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { ContactSection } from "@/components/contact-section";
import { portfolio } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="page-shell">
      <SiteHeader />

      <main>
        <Hero />
        <div className="section-divider" />
        <AboutSection />
        <div className="section-divider" />
        <SkillsSection />
        <div className="section-divider" />
        <ProjectsSection />
        <div className="section-divider" />
        <ExperienceSection />
        <div className="section-divider" />
        <ContactSection />
      </main>

      <footer className="border-t border-white/10 bg-[#080B14]/90">
        <div className="section-wrap flex min-h-[84px] flex-wrap items-center justify-between gap-4 py-6 text-xs text-slate-400">
          <a className="font-display text-sm font-bold text-slate-100" href="#top">
            {portfolio.name}
            <span className="text-cyan-400">.</span>
          </a>
          <p>Built with Next.js, TypeScript & Tailwind CSS · Data Science & AI Portfolio</p>
          <a className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-cyan-300" href="#top">
            <span>Back to top</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
    </div>
  );
}
