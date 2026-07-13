import { motion } from "motion/react";
import { Linkedin, Github, Instagram, Youtube, ArrowUpRight, Sparkles } from "lucide-react";

export default function Connect() {
  const socialCards = [
    {
      id: "linkedin",
      title: "LinkedIn",
      description: "Let's connect professionally and grow our network.",
      buttonText: "Visit LinkedIn",
      link: "https://www.linkedin.com/in/anushka-tomar-482188396",
      icon: <Linkedin className="w-8 h-8 text-[#0077B5]" />,
      gradient: "from-[#0077B5]/40 via-sky-500/20 to-transparent",
      glowColor: "group-hover:shadow-[0_0_30px_rgba(0,119,181,0.25)]",
      borderColor: "border-[#0077B5]/20 hover:border-[#0077B5]/50",
      accentBg: "bg-[#0077B5]/10",
      badge: null,
    },
    {
      id: "github",
      title: "GitHub",
      description: "Explore my coding projects, repositories, and development journey.",
      buttonText: "View GitHub",
      link: "https://github.com/Anushka817",
      icon: <Github className="w-8 h-8 text-slate-800 dark:text-slate-200" />,
      gradient: "from-slate-500/30 via-slate-700/10 to-transparent",
      glowColor: "group-hover:shadow-[0_0_30px_rgba(100,116,139,0.2)]",
      borderColor: "border-slate-300/30 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600",
      accentBg: "bg-slate-100 dark:bg-slate-900",
      badge: null,
    },
    {
      id: "instagram",
      title: "Instagram",
      description: "Join my creative journey and become part of my amazing community of 2,000+ followers.",
      buttonText: "Follow on Instagram",
      link: "https://www.instagram.com/_anushka_tomar",
      icon: <Instagram className="w-8 h-8 text-[#E1306C]" />,
      gradient: "from-[#E1306C]/40 via-[#F77737]/20 to-transparent",
      glowColor: "group-hover:shadow-[0_0_30px_rgba(225,48,108,0.25)]",
      borderColor: "border-[#E1306C]/20 hover:border-[#E1306C]/50",
      accentBg: "bg-[#E1306C]/10",
      badge: {
        text: "✨ 2K+ Community",
        className: "bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white",
      },
    },
    {
      id: "youtube",
      title: "YouTube",
      description: "Explore my videos and become part of my growing family of 1,700+ subscribers.",
      buttonText: "Visit YouTube",
      link: "https://youtube.com/@anushkatomar01",
      icon: <Youtube className="w-8 h-8 text-[#FF0000]" />,
      gradient: "from-[#FF0000]/40 via-red-500/15 to-transparent",
      glowColor: "group-hover:shadow-[0_0_30px_rgba(255,0,0,0.25)]",
      borderColor: "border-[#FF0000]/20 hover:border-[#FF0000]/50",
      accentBg: "bg-[#FF0000]/10",
      badge: {
        text: "🎉 1.7K+ Subscribers",
        className: "bg-gradient-to-r from-[#FF0000] to-red-500 text-white",
      },
    },
  ];

  return (
    <section
      id="connect"
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden"
    >
      {/* Decorative premium radial gradients for a subtle glow */}
      <div className="absolute right-10 top-10 w-96 h-96 rounded-full bg-indigo-500/5 dark:bg-indigo-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute left-10 bottom-10 w-96 h-96 rounded-full bg-purple-500/5 dark:bg-purple-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase mb-4">
            <Sparkles size={12} className="animate-spin-slow" />
            <span>Stay Tuned</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Connect <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 bg-clip-text text-transparent">With Me</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            Let's build together, exchange ideas, or keep up with my design, data science, and development path across digital networks.
          </p>
        </div>

        {/* Responsive Grid with Glassmorphism, Floating & Custom Glowing hover effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialCards.map((card, idx) => (
            <motion.a
              key={card.id}
              href={card.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              // Infinite floating effect
              animate={{ y: [0, -6, 0] }}
              whileHover={{ 
                scale: 1.03,
                y: -12,
                transition: { duration: 0.2, ease: "easeOut" }
              }}
              className={`group block relative p-[1px] rounded-3xl bg-gradient-to-br ${card.borderColor} bg-slate-200/50 dark:bg-slate-900/40 backdrop-blur-md transition-all duration-300 ${card.glowColor} overflow-hidden cursor-pointer h-full`}
            >
              {/* Card Inner background light/dark glass */}
              <div className="p-6 rounded-[23px] bg-white/90 dark:bg-slate-950/95 backdrop-blur-md h-full flex flex-col justify-between relative overflow-hidden">
                
                {/* Radial Glow Spot on top of card background */}
                <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full bg-gradient-to-br ${card.gradient} blur-2xl group-hover:scale-150 transition-transform duration-500`} />

                <div>
                  {/* Card Header Row */}
                  <div className="flex items-start justify-between mb-6 relative z-10">
                    <div className={`p-3 rounded-2xl ${card.accentBg} backdrop-blur-sm shadow-inner shrink-0`}>
                      {card.icon}
                    </div>
                    {/* Badge */}
                    {card.badge && (
                      <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${card.badge.className}`}>
                        {card.badge.text}
                      </span>
                    )}
                  </div>

                  {/* Typography Details */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight font-sans relative z-10 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-sans leading-relaxed relative z-10">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Trigger Button */}
                <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-900/60 flex items-center justify-between text-xs font-mono font-bold text-slate-800 dark:text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors relative z-10">
                  <span>{card.buttonText}</span>
                  <div className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/50 group-hover:border-indigo-200 dark:group-hover:border-indigo-900/60 transition-all">
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
