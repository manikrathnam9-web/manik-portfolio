import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { NeuralCanvas } from "@/components/neural-canvas";
import { ParticleField } from "@/components/particle-field";
import { ResumeDownload } from "@/components/resume-download";
import { Reveal } from "@/components/reveal";

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail };

export function Hero() {
  return (
    <section className="hero-section" id="top">
      <ParticleField />

      <div className="section-wrap hero-grid">
        <Reveal className="flex flex-col items-start">
          <div className="availability-pill">
            <span className="pulse-dot" />
            <span>{portfolio.availability}</span>
          </div>

          <p className="hero-name">{portfolio.name}</p>

          <h1 className="hero-title gradient-text">{portfolio.headline}</h1>

          <p className="hero-role">{portfolio.role}</p>

          <p className="hero-intro">{portfolio.introduction}</p>

          <div className="hero-actions">
            <a className="btn-primary" href="#projects">
              <span>Explore Projects</span>
              <ArrowUpRight size={17} />
            </a>
            <ResumeDownload />
          </div>

          <div className="hero-socials" aria-label="Social links">
            {portfolio.socialLinks.map((link) => {
              const Icon = socialIcons[link.label as keyof typeof socialIcons];
              return (
                <a
                  className="social-pill"
                  href={link.url}
                  key={link.label}
                  rel={link.label === "Email" ? undefined : "noreferrer"}
                  target={link.label === "Email" ? undefined : "_blank"}
                >
                  <Icon size={15} strokeWidth={1.9} />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </Reveal>

        <Reveal className="hero-visual-panel" delay={140}>
          <div className="neural-stage">
            <NeuralCanvas />

            <div className="neural-overlay-card">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                  <Sparkles size={13} />
                  <span>B.Tech CSE (Data Science) · 2023–2027</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-100">
                  ML · Deep Learning · NLP · Computer Vision
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-purple-500/30 bg-purple-500/15 px-3 py-1 text-[11px] font-medium text-purple-200">
                {portfolio.location.split(",")[0]}
              </span>
            </div>
          </div>

          <a
            className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-400"
            href="#about"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={14} className="text-purple-400" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
