import { Award, Briefcase, Trophy } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { CountUp } from "@/components/count-up";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection() {
  return (
    <>
      {/* Experience Section */}
      <section className="section-wrap section-block" id="experience">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Industry & Applied ML"
            note="Hands-on engineering experience developing end-to-end machine learning solutions."
          />
        </Reveal>

        <div className="timeline-track space-y-6">
          {portfolio.experience.map((job) => (
            <Reveal className="glass-card relative p-6 sm:p-7" delay={60} key={`${job.company}-${job.period}`}>
              <span className="timeline-node" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-purple-400/30 bg-purple-500/15 text-purple-300">
                    <Briefcase size={16} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-slate-50">{job.role}</h3>
                    <p className="text-xs font-semibold text-cyan-300">{job.company}</p>
                  </div>
                </div>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                  {job.period}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">{job.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.highlights.map((item) => (
                  <span
                    className="rounded-md border border-white/10 bg-[#080B14]/70 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Certifications Section */}
      <section className="section-wrap section-block" id="certifications">
        <Reveal>
          <SectionHeading
            eyebrow="Credentials"
            title="Verified Certifications"
            note="Structured technical coursework in Machine Learning, Artificial Intelligence, and scientific Python."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {portfolio.certifications.map((cert, index) => (
            <Reveal className="glass-card flex flex-col justify-between p-6" delay={index * 75} key={cert.title}>
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <Award size={17} />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                    {cert.year}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-50">{cert.title}</h3>
                <p className="mt-1 text-xs font-semibold text-purple-300">{cert.issuer}</p>
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-400">
                {cert.focus}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Achievements Section */}
      <section className="section-wrap section-block" id="achievements">
        <Reveal>
          <SectionHeading
            eyebrow="Milestones"
            title="Project & Academic Highlights"
            note="Measurable outcomes from evaluated machine learning models and academic performance."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolio.achievements.map((item, index) => (
            <Reveal className="glass-card p-6" delay={index * 70} key={item.label}>
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold accent-gradient-text">
                  <CountUp value={item.metric} />
                </span>
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-purple-400/25 bg-purple-500/10 text-purple-300">
                  <Trophy size={15} />
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-100">{item.label}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
