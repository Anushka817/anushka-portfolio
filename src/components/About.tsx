import { GraduationCap, Award, BookOpen, Briefcase, Zap, Heart, Sparkles, Code2, LineChart, BrainCircuit } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const stats = [
    {
      id: "academic-standing",
      label: "Current CGPA",
      value: "7.58/10",
      description: "Amity University Gwalior",
      icon: <GraduationCap className="w-5 h-5 text-indigo-500" />,
    },
    {
      id: "audience-grow",
      label: "Social Creator",
      value: "2K+",
      description: "Followers on YouTube & Instagram",
      icon: <Award className="w-5 h-5 text-purple-500" />,
    },
    {
      id: "tech-stack-count",
      label: "Tech Ecosystem",
      value: "Python/Django",
      description: "Full-Stack Web & Data Science",
      icon: <BookOpen className="w-5 h-5 text-violet-500" />,
    },
    {
      id: "industry-verified",
      label: "Industry Certified",
      value: "Deloitte",
      description: "Data Analytics Job Simulation",
      icon: <Briefcase className="w-5 h-5 text-indigo-500" />,
    },
  ];

  const corePillars = [
    {
      title: "Data Science & Machine Learning",
      description: "Analyzing large scale data patterns, building descriptive dashboards, and actively designing analytics models as my core B.Tech specialization.",
      icon: <LineChart className="w-6 h-6 text-indigo-500" />
    },
    {
      title: "Full Stack Web Engineering (Django)",
      description: "Implementing server-rendered applications with secure authentication, solid database mappings, and modular view architectures.",
      icon: <Code2 className="w-6 h-6 text-purple-500" />
    },
    {
      title: "Content Strategy & Technical Branding",
      description: "Developing technical communication skills, content scripting, video creation, and community building, demonstrated by growing a 2K+ developer audience.",
      icon: <BrainCircuit className="w-6 h-6 text-violet-500" />
    }
  ];

  const currentlyLearning = [
    { name: "Advanced Django REST Framework & SQL Models", progress: 95 },
    { name: "Data Science Libraries (Pandas, NumPy, Scikit-learn)", progress: 88 },
    { name: "Algorithms & Complex Data Structures (C++)", progress: 85 },
    { name: "Responsive UI and Vercel-inspired Glassmorphic design", progress: 90 }
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-950 transition-colors relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase mb-4">
            <Sparkles size={12} />
            <span>Discover Anushka</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Who is <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Anushka Tomar</span>?
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            A 3rd Year B.Tech Information Technology Student at Amity University Gwalior specializing in Data Science & ML.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Text Bio Area */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-sans font-bold text-slate-900 dark:text-white">
              Sleek Code, Structural Analytics, & Digital Presence
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              I am currently pursuing my 3rd year of B.Tech in Information Technology at <strong>Amity University Gwalior</strong> with a CGPA of <strong>7.58 / 10</strong>. I am highly passionate about <strong>Full Stack Development, Data Analytics, and Artificial Intelligence</strong>, exploring how elegant design integrates with robust computation.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
              Specializing in <strong>Data Science & Machine Learning</strong>, I am actively building projects that leverage Python, Django, and modern database structures. I am <strong>actively seeking internship opportunities</strong> to gain real-world experience, expand my technical boundaries, and contribute to production-grade applications. Beyond coding, I run an active developer channel/presence with <strong>2K+ followers</strong>, polishing my communication and marketing skills.
            </p>

            {/* Quick badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Data Science Specialization", "Django Full Stack", "Content Creator", "Problem Solver", "Collaborative Leader"].map((badge) => (
                <span
                  key={badge}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-900 border border-slate-200/55 dark:border-slate-800/50 text-slate-600 dark:text-slate-350"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Active Learning Area */}
            <div className="p-6 rounded-2xl bg-gradient-to-tr from-slate-50 to-indigo-500/5 dark:from-slate-900/40 dark:to-purple-500/5 border border-slate-200/50 dark:border-slate-800/50 shadow-sm mt-8">
              <h4 className="text-sm font-mono font-bold tracking-wider uppercase text-slate-900 dark:text-slate-100 mb-4 flex items-center space-x-1.5">
                <Zap size={14} className="text-indigo-500" />
                <span>What I'm Actively Exploring</span>
              </h4>
              <div className="space-y-4">
                {currentlyLearning.map((tech) => (
                  <div key={tech.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-700 dark:text-slate-300">{tech.name}</span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-mono">{tech.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                        style={{ width: `${tech.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Bento Grid Stats / Achievements */}
          <div className="lg:col-span-6 space-y-8">
            {/* Stats Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.id}
                  id={stat.id}
                  className="p-6 rounded-2xl bg-slate-100/40 dark:bg-slate-900/40 border border-slate-200/40 dark:border-slate-800/50 hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 shadow-sm group-hover:scale-105 transition-transform">
                      {stat.icon}
                    </div>
                    <span className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white bg-gradient-to-tr from-indigo-500 to-purple-500 bg-clip-text group-hover:text-transparent transition-colors">
                      {stat.value}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-slate-800 dark:text-slate-200 tracking-tight">
                    {stat.label}
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Core Capabilities */}
            <div className="space-y-4">
              <h4 className="text-sm font-mono font-bold tracking-wider uppercase text-slate-400">
                Core Domains & Skills Focus
              </h4>
              <div className="space-y-3">
                {corePillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="flex items-start space-x-4 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/40 bg-slate-50/50 dark:bg-slate-900/20"
                  >
                    <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-850 shadow-sm">
                      {pillar.icon}
                    </div>
                    <div className="space-y-1">
                      <h5 className="text-sm font-semibold text-slate-900 dark:text-white font-sans">
                        {pillar.title}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
