import { useState } from "react";
import { Code2, Cpu, Wrench, Sparkles, Star, CheckCircle, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface SkillItem {
  name: string;
  level: number; // 0 to 100
  desc: string;
}

export default function Skills() {
  const categories = [
    {
      id: "programming",
      title: "Programming Languages",
      icon: <Code2 className="w-5 h-5 text-indigo-500" />,
      skills: [
        { name: "HTML", level: 95, desc: "Structure, semantics, and standard web accessibility layouts" },
        { name: "CSS", level: 90, desc: "Modern layouts, flexbox, grid, and responsive styling" },
        { name: "JavaScript", level: 85, desc: "Interactive features, client-side logic, and DOM events" },
        { name: "Python", level: 90, desc: "Data structures, analytical scripts, and backend tools" },
        { name: "C++", level: 80, desc: "Object-oriented programming, data structures, and algorithms" },
        { name: "SQL", level: 85, desc: "Relational queries, table structures, and schema design" }
      ]
    },
    {
      id: "frameworks",
      title: "Frameworks & Backends",
      icon: <Cpu className="w-5 h-5 text-purple-500" />,
      skills: [
        { name: "Django", level: 85, desc: "Robust database models, secure user authentication, and admin panels" }
      ]
    },
    {
      id: "tools",
      title: "Tools & Analytics",
      icon: <Wrench className="w-5 h-5 text-violet-500" />,
      skills: [
        { name: "Git", level: 88, desc: "Local commits, branching flows, merging, and version history" },
        { name: "GitHub", level: 90, desc: "Repository hosting, open-source syncs, and pull requests" },
        { name: "VS Code", level: 95, desc: "Environment customization, key extension packages, and terminal usage" },
        { name: "Power BI", level: 75, desc: "Designing visual dashboards, data modeling, and reporting" },
        { name: "Microsoft Excel", level: 80, desc: "Pivot tables, formatting, lookup functions, and charts" }
      ]
    },
    {
      id: "soft-skills",
      title: "Soft Skills Focus",
      icon: <Sparkles className="w-5 h-5 text-indigo-500" />,
      skills: [
        { name: "Leadership", level: 85, desc: "Guiding project directions and organizing student events" },
        { name: "Communication", level: 90, desc: "Conveying ideas clearly and hosting local coding discussions" },
        { name: "Teamwork", level: 88, desc: "Coordinating tasks in group projects and university activities" },
        { name: "Problem Solving", level: 85, desc: "Breaking complex issues into standard computational steps" },
        { name: "Time Management", level: 88, desc: "Scheduling events, academic work, and skill studies" }
      ]
    }
  ];

  const [activeTab, setActiveTab] = useState("all");

  const filteredCategories = activeTab === "all" 
    ? categories 
    : categories.filter(c => c.id === activeTab);

  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden"
    >
      {/* Background Decorative Graphic */}
      <div className="absolute right-0 top-1/4 w-80 h-80 rounded-full bg-purple-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-80 h-80 rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono text-xs font-semibold uppercase mb-4">
            <Sparkles size={12} />
            <span>Abilities Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Comprehensive <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 bg-clip-text text-transparent">Skill Set</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            A visual matrix of my technical capabilities, software tools, and key professional strengths.
          </p>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                activeTab === "all"
                  ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-md"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
              }`}
            >
              All Skills
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                  activeTab === cat.id
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-md"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
                }`}
              >
                {cat.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid layout of Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/40 backdrop-blur-sm hover:border-slate-300 dark:hover:border-slate-800 transition-all shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 flex flex-col"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-850">
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-inner">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  {category.title}
                </h3>
              </div>

              {/* Category Skill Bars */}
              <div className="space-y-6 flex-grow">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="group space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <ChevronRight size={14} className="text-indigo-500 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-250 font-sans group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs font-bold font-mono text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Slider */}
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-950 border border-slate-200/20 dark:border-slate-850 overflow-hidden relative">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    
                    {/* Tiny Description */}
                    <p className="text-[11px] text-slate-400 font-sans pl-1 pt-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Floating tech stack icon ribbon */}
        <div className="mt-16 pt-12 border-t border-slate-200/50 dark:border-slate-900/50">
          <p className="text-center text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-8">
            Floating Ecosystem Technologies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-60">
            {["HTML", "CSS", "JavaScript", "Python", "C++", "SQL", "Django", "Git", "GitHub", "VS Code", "Power BI", "Excel"].map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs font-semibold tracking-wider text-slate-500 hover:text-slate-950 dark:hover:text-white hover:scale-105 hover:opacity-100 transition-all cursor-default"
              >
                // {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
