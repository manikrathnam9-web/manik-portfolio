import { Brain, Code2, Database, Eye, Sparkles, Wrench } from "lucide-react";
import { portfolio, type SkillCategory } from "@/data/portfolio";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const iconMap: Record<SkillCategory["icon"], typeof Code2> = {
  code: Code2,
  database: Database,
  brain: Brain,
  sparkles: Sparkles,
  eye: Eye,
  wrench: Wrench,
};

export function SkillsSection() {
  return (
    <section className="section-wrap section-block" id="skills">
      <Reveal>
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Capabilities"
          note="Categorized toolkit across programming, statistical modeling, deep learning, computer vision, and analytics."
        />
      </Reveal>

      <div className="skills-grid">
        {portfolio.skills.map((group, index) => {
          const Icon = iconMap[group.icon];
          const isCyan = index % 2 === 1;

          return (
            <Reveal className="glass-card flex flex-col p-6" delay={(index % 3) * 70} key={group.id}>
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl border ${
                    isCyan
                      ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                      : "border-purple-400/30 bg-purple-400/10 text-purple-300"
                  }`}
                >
                  <Icon size={19} strokeWidth={1.9} />
                </span>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    0{index + 1}
                  </span>
                  <h3 className="text-base font-bold text-slate-50">{group.category}</h3>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-400">{group.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
