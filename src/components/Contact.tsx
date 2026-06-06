import { useScrollReveal } from "../hooks/useScrollReveal";
import { personalInfo } from "../data/resume";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);

  // This is a static site demo — real contact form would need a backend
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div
        ref={ref}
        className={`reveal ${isVisible ? "visible" : ""}`}
      >
        <div className="flex items-center gap-3 mb-4">
          <Send size={28} className="text-accent" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            联系我
          </h2>
        </div>
        <p className="text-slate-500 mb-12">
          如果您对我的背景感兴趣，欢迎随时联系我
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info cards */}
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Mail size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">邮箱</p>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-slate-900 hover:text-accent transition-colors font-medium"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="p-3 bg-accent/10 rounded-lg">
                <Phone size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">电话</p>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-slate-900 hover:text-accent transition-colors font-medium"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="p-3 bg-accent/10 rounded-lg">
                <MapPin size={20} className="text-accent" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">所在地</p>
                <p className="text-slate-900 font-medium">{personalInfo.location}</p>
              </div>
            </div>
          </div>

          {/* Quick form */}
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">👋</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">感谢您的留言！</h3>
                <p className="text-slate-500 text-sm">我会尽快回复您。</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">
                    姓名
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    placeholder="您的姓名"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">
                    邮箱
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-400 mb-1">
                    留言
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                    placeholder="您的留言..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 px-6 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  发送消息
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
