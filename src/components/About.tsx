import { useScrollReveal } from "../hooks/useScrollReveal";
import { personalInfo } from "../data/resume";
import { User } from "lucide-react";

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        className={`reveal ${isVisible ? "visible" : ""}`}
      >
        <div className="flex items-center gap-3 mb-8">
          <User size={28} className="text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            关于我
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 space-y-4">
            {personalInfo.aboutMe.map((text, i) => (
              <p key={i} className="text-slate-600 leading-relaxed text-lg">
                {text}
              </p>
            ))}
          </div>

          {/* Quick facts card */}
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                年龄
              </p>
              <p className="text-slate-900 font-medium">{personalInfo.age} 岁</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                邮箱
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-accent hover:underline text-sm"
              >
                {personalInfo.email}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                电话
              </p>
              <p className="text-slate-900 font-medium">{personalInfo.phone}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">
                所在地
              </p>
              <p className="text-slate-900 font-medium">{personalInfo.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
