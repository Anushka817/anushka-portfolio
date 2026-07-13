import { Award, Lightbulb, Users2, Sparkles, CheckCircle, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function Achievements() {
  const achievements = [
    {
      id: "deloitte-simulation",
      title: "Deloitte Data Analytics Job Simulation",
      subtitle: "Professional Simulation via Forage",
      date: "July 2026",
      icon: <Award className="w-6 h-6 text-emerald-500" />,
      color: "from-emerald-500/10 to-teal-500/5 hover:border-emerald-500/30",
      iconBg: "bg-emerald-500/10 border-emerald-500/20",
      description: "Successfully finalized practical analytical scenarios modeled by Deloitte specialists, resolving complex operational questions.",
      highlights: [
        "Conducted structured data analysis on forensic and analytical records.",
        "Engineered dashboard interfaces to display real-time business metrics.",
        "Refined critical thinking skills to present recommendations."
      ]
    },
    {
      id: "ideathon",
      title: "Participated in an Ideathon",
      subtitle: "University Innovation Pitch",
      date: "March 2026",
      icon: <Lightbulb className="w-6 h-6 text-indigo-500" />,
      color: "from-indigo-500/10 to-blue-500/5 hover:border-indigo-500/30",
      iconBg: "bg-indigo-500/10 border-indigo-500/20",
      description: "Collaborated in a dedicated team of student developers and designers to ideate and pitch a web-based administration tool.",
      highlights: [
        "Designed logical databases and user journey wireframes for the solution.",
        "Prepared and delivered a technical pitch in front of college faculty judges.",
        "Sharpened rapid prototyping, communication, and presentation techniques."
      ]
    },
    {
      id: "college-volunteering",
      title: "Volunteered in College Events",
      subtitle: "Amity University Gwalior",
      date: "2024 - Present",
      icon: <Users2 className="w-6 h-6 text-purple-500" />,
      color: "from-purple-500/10 to-pink-500/5 hover:border-purple-500/30",
      iconBg: "bg-purple-500/10 border-purple-500/20",
      description: "Actively contributed to organizing departmental symposiums, tech festivals, and various student engagement projects.",
      highlights: [
        "Coordinated event logistics and resource schedules for tech workshops.",
        "Managed student crowds and speaker schedules during live sessions.",
        "Acquired valuable skills in leadership, crisis management, and teamwork."
      ]
    }
  ];

  return (
    <section
      id="achievements"
      className="py-24 bg-white dark:bg-slate-950 transition-colors relative overflow-hidden"
    >
      {/* Background radial soft light */}
      <div className="absolute left-1/3 top-1/2 w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase mb-4">
            <Sparkles size={12} />
            <span>Honorable Highlights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Genuine <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-600 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            A verified display of college, analytical, and leadership achievements that highlight my proactive approach.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {achievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-gradient-to-br ${ach.color} backdrop-blur-sm transition-all duration-300 group flex flex-col justify-between shadow-sm hover:shadow-xl hover:shadow-indigo-500/5`}
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 rounded-2xl border ${ach.iconBg} shadow-inner`}>
                    {ach.icon}
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-500">
                    {ach.date}
                  </span>
                </div>

                {/* Typography */}
                <span className="text-xs font-mono font-bold text-indigo-500 dark:text-indigo-400 uppercase tracking-wider block mb-1">
                  {ach.subtitle}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {ach.title}
                </h3>
                
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
                  {ach.description}
                </p>

                {/* Milestone Bullets */}
                <ul className="mt-6 space-y-3 pt-6 border-t border-slate-100 dark:border-slate-900">
                  {ach.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start space-x-2.5 text-xs text-slate-600 dark:text-slate-400">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-normal">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Interactive Hover Indicator */}
              <div className="mt-8 flex items-center justify-between text-xs font-mono font-bold text-indigo-500 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span>Verified Milestone</span>
                <ArrowUpRight size={14} className="animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
