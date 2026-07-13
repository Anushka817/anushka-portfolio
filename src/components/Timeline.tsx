import { useState } from "react";
import { GraduationCap, Briefcase, Award, CheckCircle2, Calendar, MapPin, Sparkles } from "lucide-react";
import { TimelineItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function Timeline() {
  const [activeTab, setActiveTab] = useState<"education" | "experience">("education");

  const educationTimeline: TimelineItem[] = [
    {
      id: "btech-it",
      type: "Education",
      title: "B.Tech in Information Technology",
      subtitle: "Amity University Gwalior",
      date: "2024 - Present",
      description: "Specializing in Data Science and Machine Learning. Currently in 3rd Year (B.Tech Information Technology) maintaining a 7.58 / 10 CGPA. Hands-on experience with Python, Django, database management systems, and core computer science fundamentals.",
      tags: ["Data Science", "Machine Learning", "Python", "Django", "DBMS", "Algorithms"]
    }
  ];

  const experienceTimeline: TimelineItem[] = [
    {
      id: "internship-search",
      type: "Achievement",
      title: "Currently Looking for Internship",
      subtitle: "Open to Opportunities",
      date: "Present",
      description: "Actively seeking a software engineering, full stack development, or data analytics internship where I can apply my Python, Django, SQL, and analytical skills to solve real-world problems.",
      tags: ["Internship", "Full Stack", "Data Analytics", "Career Launch"]
    },
    {
      id: "deloitte-simulation",
      type: "Experience",
      title: "Deloitte Data Analytics Job Simulation",
      subtitle: "Forage Simulation Hub",
      date: "July 2026",
      description: "Successfully completed practical tasks involving data analysis, forensic technology, data model cleanups, compiling analytical metrics, and designing robust presentation dashboards.",
      tags: ["Data Analysis", "Forensic Tech", "Dashboard Design", "Analytical Metrics"]
    },
    {
      id: "built-portfolio",
      type: "Experience",
      title: "Built Personal Portfolio",
      subtitle: "Personal Web Project",
      date: "July 2026",
      description: "Designed and engineered an elegant, fully responsive premium developer portfolio to showcase my genuine certifications, academic history, and technical skill set.",
      tags: ["React", "Vite", "Tailwind CSS", "Motion"]
    },
    {
      id: "ideathon-entrant",
      type: "Achievement",
      title: "Participated in an Ideathon",
      subtitle: "University Innovation Event",
      date: "March 2026",
      description: "Collaborated in a team of student innovators to design, structure, and pitch a technical solution aimed at resolving regional administrative and digital challenges.",
      tags: ["Ideathon", "Innovation Pitch", "Collaboration", "Problem Solving"]
    },
    {
      id: "college-volunteering",
      type: "Experience",
      title: "Volunteered in College Events",
      subtitle: "Amity University Gwalior",
      date: "2024 - Present",
      description: "Actively contributed to organizing department symposiums, tech festivals, and extracurricular activities, coordinating logistics and managing student engagement.",
      tags: ["Event Management", "Team Coordination", "College Leadership", "Activities"]
    }
  ];

  const activeTimeline = activeTab === "education" ? educationTimeline : experienceTimeline;

  return (
    <section
      id="timeline"
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono text-xs font-semibold uppercase mb-4">
            <Sparkles size={12} />
            <span>My Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Academic & Professional <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Timeline</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            A chronological overview of my educational milestones, simulations, project experiences, and key technical achievements.
          </p>

          {/* Timeline Toggler */}
          <div className="inline-flex p-1.5 bg-slate-200/50 dark:bg-slate-900/60 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 mt-10">
            <button
              onClick={() => setActiveTab("education")}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all cursor-pointer ${
                activeTab === "education"
                  ? "bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-md"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
              }`}
            >
              <GraduationCap size={14} />
              <span>Education</span>
            </button>
            <button
              onClick={() => setActiveTab("experience")}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all cursor-pointer ${
                activeTab === "experience"
                  ? "bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-md"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800"
              }`}
            >
              <Briefcase size={14} />
              <span>Projects & Achievements</span>
            </button>
          </div>
        </div>

        {/* Vertical Timeline Tree */}
        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-violet-600/10" />

          {/* Timeline Entries */}
          <div className="space-y-12">
            <AnimatePresence mode="popLayout">
              {activeTimeline.map((item, index) => {
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.4 }}
                    className={`relative flex flex-col md:flex-row items-start ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Glowing Bullet Dot Anchor on line */}
                    <div className="absolute left-[9px] md:left-1/2 top-4 -translate-x-[0px] md:-translate-x-[7px] w-4.5 h-4.5 rounded-full border-4 border-slate-50 dark:border-slate-950 bg-indigo-500 shadow-md shadow-indigo-500/40 z-10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping absolute" />
                    </div>

                    {/* Left/Right Card spacing */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                      <div className="p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-850 bg-white/60 dark:bg-slate-900/40 backdrop-blur-md shadow-sm hover:border-slate-300 dark:hover:border-slate-800 hover:shadow-lg transition-all group relative overflow-hidden">
                        
                        {/* Floating subtle radial glow */}
                        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

                        {/* Card Header */}
                        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                          {/* Chrono Pill */}
                          <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-mono text-[10px] font-bold tracking-wider uppercase">
                            <Calendar size={10} />
                            <span>{item.date}</span>
                          </span>

                          <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                            {item.type}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white font-sans tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        
                        <p className="text-xs font-semibold text-slate-500 dark:text-indigo-400 font-sans mt-0.5">
                          {item.subtitle}
                        </p>

                        <p className="mt-3.5 text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                          {item.description}
                        </p>

                        {/* Tags list */}
                        {item.tags && (
                          <div className="flex flex-wrap gap-1.5 mt-5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono tracking-wider bg-slate-100 dark:bg-slate-950 border border-slate-200/40 dark:border-slate-850 text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                              >
                                #{tag.toLowerCase()}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Spacer panel for alignment on large screens */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
