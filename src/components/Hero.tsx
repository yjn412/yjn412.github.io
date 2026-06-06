import { useScrollReveal } from "../hooks/useScrollReveal";
import { personalInfo } from "../data/resume";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";

export default function Hero() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-slate-50 to-white"
    >
      {/* Subtle background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-indigo-50/30 rounded-full blur-3xl" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 text-center px-6 max-w-3xl mx-auto transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-sm font-medium tracking-widest text-accent uppercase mb-6">
          {personalInfo.title}
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
          {personalInfo.name}
        </h1>

        <p className="text-lg md:text-xl text-slate-500 leading-relaxed mb-10 max-w-xl mx-auto">
          {personalInfo.tagline}
        </p>

        {/* Quick contact links */}
        <div className="flex items-center justify-center gap-6 text-slate-400 mb-12">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
          >
            <Mail size={16} />
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone}`}
            className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
          >
            <Phone size={16} />
            {personalInfo.phone}
          </a>
          <span className="flex items-center gap-2 text-sm">
            <MapPin size={16} />
            {personalInfo.location}
          </span>
        </div>

        {/* Scroll down indicator */}
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-2 text-slate-300 hover:text-accent transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">了解更多</span>
          <ChevronDown size={20} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
