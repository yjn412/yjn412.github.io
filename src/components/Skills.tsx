import { useScrollReveal } from "../hooks/useScrollReveal";
import { skillCategories } from "../data/resume";
import { Wrench } from "lucide-react";

const TAG_COLORS = [
  "bg-blue-50 text-blue-700 border-blue-100",
  "bg-indigo-50 text-indigo-700 border-indigo-100",
  "bg-sky-50 text-sky-700 border-sky-100",
  "bg-violet-50 text-violet-700 border-violet-100",
  "bg-emerald-50 text-emerald-700 border-emerald-100",
];

export default function Skills() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div
        ref={ref}
        className={`reveal ${isVisible ? "visible" : ""}`}
      >
        <div className="flex items-center gap-3 mb-12">
          <Wrench size={28} className="text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            专业技能
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, i) => (
            <div key={i} className="bg-white rounded-xl p-6 border border-slate-100 hover:shadow-md transition-shadow">
              <h3 className="text-sm font-semibold tracking-wider text-slate-900 uppercase mb-4">
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item, j) => (
                  <span
                    key={j}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full border ${TAG_COLORS[(i + j) % TAG_COLORS.length]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
