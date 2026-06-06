import { useScrollReveal } from "../hooks/useScrollReveal";
import { experiences } from "../data/resume";
import { Briefcase, CheckCircle } from "lucide-react";

export default function Experience() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="section bg-slate-50/50">
      <div
        ref={ref}
        className={`reveal ${isVisible ? "visible" : ""}`}
      >
        <div className="flex items-center gap-3 mb-12">
          <Briefcase size={28} className="text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            工作经历
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-slate-200" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-12 md:pl-16">
                {/* Timeline dot */}
                <div className="absolute left-[10px] md:left-[18px] top-2 w-[12px] h-[12px] rounded-full bg-accent ring-4 ring-accent/10" />

                {/* Period badge */}
                <span className="inline-block text-xs font-medium tracking-wider text-accent uppercase mb-2 bg-accent/5 px-3 py-1 rounded-full">
                  {exp.period}
                </span>

                <h3 className="text-xl font-semibold text-slate-900 mt-2">
                  {exp.role}
                </h3>
                <p className="text-slate-500 text-sm mb-4">{exp.company}</p>

                <ul className="space-y-2">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-slate-600 text-sm leading-relaxed">
                      <CheckCircle size={14} className="text-accent mt-0.5 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
