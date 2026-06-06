import { personalInfo } from "../data/resume";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          &copy; {year} {personalInfo.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6 text-sm text-slate-400">
          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-accent transition-colors"
          >
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone}`}
            className="hover:text-accent transition-colors"
          >
            {personalInfo.phone}
          </a>
        </div>
      </div>
    </footer>
  );
}
