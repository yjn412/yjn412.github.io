import { useScrollReveal } from "../hooks/useScrollReveal";
import { education } from "../data/resume";
import { GraduationCap, BookOpen } from "lucide-react";

export default function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="section bg-slate-50/50">
      <div
        ref={ref}
        className={`reveal ${isVisible ? "visible" : ""}`}
      >
        <div className="flex items-center gap-3 mb-12">
          <GraduationCap size={28} className="text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            教育背景
          </h2>
        </div>

        <div className="space-y-8">
          {education.map((edu, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 md:p-8 border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {edu.school}
                  </h3>
                  <p className="text-accent font-medium text-sm mt-1">{edu.degree}</p>
                </div>
                <span className="text-xs font-medium tracking-wider text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full whitespace-nowrap self-start">
                  {edu.period}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-slate-500 text-xs uppercase tracking-wider mb-2">
                  <BookOpen size={14} />
                  主要课程
                </div>
                <ul className="space-y-2">
                  {edu.courses.map((course, j) => (
                    <li
                      key={j}
                      className="text-slate-600 text-sm leading-relaxed pl-4 border-l-2 border-accent/20 hover:border-accent transition-colors"
                    >
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
