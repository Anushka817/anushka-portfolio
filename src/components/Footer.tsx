import { useState, useEffect } from "react";
import { ArrowUp, Github, Linkedin, Mail, Instagram, Youtube, Sparkles, Heart } from "lucide-react";

export default function Footer() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  // Fetch real persistent visitor stats on footer mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch("/api/stats");
        const data = await response.json();
        if (data.success) {
          setVisitorCount(data.visitors);
        }
      } catch (err) {
        console.error("Stats fetching error");
      }
    };
    fetchStats();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/anushka-tomar-482188396", icon: <Linkedin size={16} /> },
    { name: "GitHub", href: "https://github.com/Anushka817", icon: <Github size={16} /> },
    { name: "Email", href: "mailto:anushka2022172@gmail.com", icon: <Mail size={16} /> },
    { name: "Instagram", href: "https://www.instagram.com/_anushka_tomar", icon: <Instagram size={16} /> },
    { name: "YouTube", href: "https://youtube.com/@anushkatomar01", icon: <Youtube size={16} /> },
  ];

  return (
    <footer
      id="footer"
      className="py-16 bg-slate-950 text-slate-400 border-t border-slate-900 transition-colors relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Footer Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-base shadow-md">
                <span>A</span>
              </div>
              <span className="font-sans font-bold text-base text-white tracking-tight">
                Anushka Tomar
              </span>
            </a>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed font-sans">
              Designing modular full-stack interfaces, structuring SQL queries, and exploring artificial intelligence vectors with absolute precision and craftsmanship.
            </p>
          </div>

          {/* Quick links Col */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium font-sans">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#certifications" className="hover:text-white transition-colors">Certificates</a>
              <a href="#timeline" className="hover:text-white transition-colors">Timeline</a>
              <a href="#resume" className="hover:text-white transition-colors">Resume</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>

          {/* Location & Statistics Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Live Hub Activity
            </h4>
            
            <div className="space-y-2.5 font-mono text-[11px] text-slate-500">
              <div className="flex items-center justify-between">
                <span>Location:</span>
                <span className="text-slate-300 font-semibold flex items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                  India Hub
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total Page Visits:</span>
                <span className="text-indigo-400 font-bold">
                  {visitorCount !== null ? `${visitorCount} views` : "Connecting..."}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom area */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Social icons */}
          <div className="flex items-center space-x-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-slate-900 text-slate-500 hover:text-white transition-all cursor-pointer hover:scale-105"
                title={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>

          {/* Copyright notice */}
          <div className="text-center sm:text-right space-y-1.5">
            <p className="text-[11px] text-slate-500 font-sans tracking-wide font-medium">
              © 2026 Anushka Tomar. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-600 font-sans font-medium">
              Designed & Developed by Anushka Tomar
            </p>
            <div className="flex items-center justify-center sm:justify-end pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/5 text-emerald-400 border border-emerald-500/10 font-sans">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open to Internship Opportunities</span>
              </span>
            </div>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl border border-slate-900 bg-slate-950/40 hover:bg-slate-900 text-slate-500 hover:text-white transition-all cursor-pointer hover:-translate-y-0.5"
            title="Back to top"
          >
            <ArrowUp size={16} />
          </button>

        </div>

      </div>
    </footer>
  );
}
