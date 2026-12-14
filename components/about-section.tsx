import { BrainCircuit, Compass, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function AboutSection() {
  const primaryDegree = portfolio.education[0];

  return (
    <section className="section-wrap section-block" id="about">
      <Reveal>
        <SectionHeading
          eyebrow="About Me"
          title="Engineering intelligence from raw data."
          note="Final-year B.Tech Computer Science Engineering (Data Science) student focused on turning analytical rigor into production-ready AI systems."
        />
      </Reveal>

      <div className="bento-grid">
        {/* Main Profile Card */}
        <Reveal className="glass-card bento-span-7 p-7 sm:p-8" delay={40}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
            <BrainCircuit size={15} className="text-purple-400" />
            <span>Profile & Focus</span>
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-50">
            Bridging Data Science foundations with applied AI engineering.
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            {portfolio.resumeSummary}
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            From building real-time facial recognition attendance pipelines and convolutional cloud classifiers to
            designing stateful LangGraph AI agents and explainable churn models, I enjoy owning the full lifecycle from
            data preparation to deployment.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-cyan-400" />
              {portfolio.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles size={14} className="text-purple-400" />
              Open to Data Science & ML Roles
            </span>
          </div>
        </Reveal>

        {/* Education Bento Card */}
        <Reveal className="glass-card bento-span-5 p-7 sm:p-8" delay={100}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
              <GraduationCap size={15} className="text-cyan-400" />
              <span>Education</span>
            </span>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
              {primaryDegree.period}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-bold text-slate-50">
            {primaryDegree.qualification}
          </h3>
          <p className="mt-1 text-sm text-slate-300">{primaryDegree.institution}</p>
          <p className="mt-2 text-xs font-semibold text-purple-300">{primaryDegree.detail}</p>

          <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
            {portfolio.education.slice(1).map((edu) => (
              <div className="flex items-start justify-between gap-3 text-xs" key={edu.institution}>
                <div>
                  <p className="font-semibold text-slate-200">{edu.qualification}</p>
                  <p className="text-slate-400">{edu.institution}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-slate-300">{edu.period}</p>
                  <p className="text-cyan-300/90">{edu.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Research & Domain Interests Bento Card */}
        <Reveal className="glass-card bento-span-7 p-7 sm:p-8" delay={140}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
            <Compass size={15} className="text-purple-400" />
            <span>Core Interests</span>
          </div>
          <h3 className="mt-2 text-lg font-bold text-slate-50">
            Domains I explore & build in
          </h3>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {portfolio.interests.map((interest) => (
              <span
                className="rounded-xl border border-purple-500/25 bg-purple-500/10 px-3.5 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-200"
                key={interest}
              >
                {interest}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Verified Highlights Bento Card */}
        <Reveal className="glass-card bento-span-5 grid grid-cols-2 gap-4 p-7 sm:p-8" delay={180}>
          <div className="rounded-xl border border-white/8 bg-[#080B14]/60 p-4">
            <p className="font-display text-2xl font-bold text-cyan-400">
              <CountUp value="95%" />
            </p>
            <p className="mt-1 text-xs text-slate-400">Sky/Cloud CNN Test Accuracy</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-[#080B14]/60 p-4">
            <p className="font-display text-2xl font-bold text-purple-400">
              <CountUp value="92%" />
            </p>
            <p className="mt-1 text-xs text-slate-400">Fake News NLP Accuracy</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-[#080B14]/60 p-4">
            <p className="font-display text-2xl font-bold text-slate-100">
              <CountUp value="6" />
            </p>
            <p className="mt-1 text-xs text-slate-400">Featured AI & Data Projects</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-[#080B14]/60 p-4">
            <p className="font-display text-2xl font-bold text-cyan-300">
              <CountUp value="3" />
            </p>
            <p className="mt-1 text-xs text-slate-400">Verified Certifications</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
