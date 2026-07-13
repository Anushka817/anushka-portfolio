import { useState } from "react";
import { Download, FileText, Check, Copy, Sparkles, Terminal, BookOpen, User, Mail, Link as LinkIcon } from "lucide-react";
import { motion } from "motion/react";

export default function Resume() {
  const [activeTab, setActiveTab] = useState<"markdown" | "json">("markdown");
  const [copied, setCopied] = useState(false);

  const rawMarkdown = `
# ANUSHKA TOMAR
## 3rd Year B.Tech Information Technology Student

- **Email:** anushka2022172@gmail.com
- **Phone:** +91 9685462902
- **Location:** Madhya Pradesh, India
- **LinkedIn:** linkedin.com/in/anushka-tomar-482188396
- **GitHub:** github.com/Anushka817

---

### EDUCATION
- **Bachelor of Technology (B.Tech) - Information Technology** | 2024 - Present
  * Amity University Gwalior
  * Specialization in Data Science and Machine Learning
  * Current CGPA: 7.58 / 10 | 3rd Year
  * Relevant Coursework: Data Structures, Algorithms, Python, DBMS, Web Development, SQL

### VERIFIED CERTIFICATIONS
- **Deloitte Data Analytics Job Simulation** (via Forage) | July 11th, 2026
  * Verification Code: etMdvzv2pRR69E6Ad / 6a5073b2e65ae633930c83de
  * Practical Tasks completed in: Data Analysis, Forensic Technology.
- **College Volunteering Certificate** (Amity University Gwalior) | 2024 - Present
  * Volunteered in various college activities, tech fests, and cultural events.

### KEY ACHIEVEMENTS
- **Participated in an Ideathon**: Collaborated in a team of student innovators to design, structure, and pitch a technical solution.
- **Deloitte Data Analytics Job Simulation**: Completed analytical tasks, Forensic Tech modules, and dashboard designs.
- **Volunteered in College Events and Activities**: Actively contributed to organizing events, tech festivals, and department activities.
- **Built Personal Portfolio**: Programmed and published this elegant, responsive developer website.

### KEY SKILLS
- **Programming Languages:** HTML, CSS, JavaScript, Python, C++, SQL
- **Frameworks:** Django
- **Tools:** Git, GitHub, VS Code, Power BI, Microsoft Excel
- **Soft Skills:** Leadership, Communication, Teamwork, Problem Solving, Time Management
  `;

  const rawJson = `{
  "personalInfo": {
    "name": "Anushka Tomar",
    "role": "3rd Year B.Tech Information Technology Student (Specialization: Data Science & ML)",
    "email": "anushka2022172@gmail.com",
    "phone": "+91 9685462902",
    "location": "Madhya Pradesh, India",
    "openToRoles": ["Software Engineering Intern", "Data Analytics Intern", "Django Developer Intern"]
  },
  "education": [
    {
      "degree": "B.Tech in Information Technology (Data Science & ML)",
      "period": "2024 - Present",
      "institution": "Amity University Gwalior",
      "cgpa": "7.58 / 10"
    }
  ],
  "certifications": [
    {
      "title": "Deloitte Data Analytics Job Simulation",
      "issuer": "Forage",
      "date": "July 11th, 2026",
      "verificationCode": "etMdvzv2pRR69E6Ad"
    },
    {
      "title": "College Volunteering Certificate",
      "issuer": "Amity University Gwalior",
      "date": "2024 - Present"
    }
  ],
  "achievements": [
    "Participated in an Ideathon",
    "Successfully completed Deloitte Data Analytics Job Simulation (Forage)",
    "Volunteered in College Events and Activities",
    "Built Personal Portfolio"
  ],
  "skills": {
    "programming": ["HTML", "CSS", "JavaScript", "Python", "C++", "SQL"],
    "frameworks": ["Django"],
    "tools": ["Git", "GitHub", "VS Code", "Power BI", "Microsoft Excel"],
    "softSkills": ["Leadership", "Communication", "Teamwork", "Problem Solving", "Time Management"]
  }
}`;

  const handleCopyText = () => {
    const textToCopy = activeTab === "markdown" ? rawMarkdown : rawJson;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([rawMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Anushka_Tomar_Resume.md";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="resume"
      className="py-24 bg-white dark:bg-slate-950 transition-colors relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase mb-4">
            <FileText size={12} />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Interactive <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Resume</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            Inspect my resume directly in code format or download a standard markdown draft to view locally.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Intro Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/30 backdrop-blur-sm relative overflow-hidden shadow-sm hover:shadow-md transition-all">
              
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl" />
              
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white mb-6 shadow-md shadow-indigo-500/10">
                <Terminal size={22} />
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">
                Developer-First CV Preview
              </h3>
              
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                My resume is structured in clean Markdown and JSON schemas. This interactive code terminal allows you to copy my credentials or review them with absolute ease.
              </p>

              <div className="space-y-4 mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-xs font-sans text-slate-600 dark:text-slate-400">
                <div className="flex items-center space-x-3">
                  <User size={14} className="text-indigo-500" />
                  <span>Anushka Tomar</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={14} className="text-purple-500" />
                  <span className="font-mono">anushka2022172@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BookOpen size={14} className="text-violet-500" />
                  <span>B.Tech IT (2024 - Present)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownload}
                  className="w-full py-3 px-4 rounded-xl text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 hover:opacity-95 shadow-lg shadow-indigo-500/20 flex items-center justify-center space-x-2 cursor-pointer transition-opacity"
                >
                  <Download size={14} />
                  <span>Download CV (.md)</span>
                </button>
              </div>

            </div>
          </div>

          {/* Right IDE Terminal mockup */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-900 dark:bg-slate-950 shadow-2xl overflow-hidden font-mono text-xs">
              
              {/* Terminal Header */}
              <div className="bg-slate-950 px-4 py-3 flex items-center justify-between border-b border-slate-800/50">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-slate-400 pl-4 text-[10px] font-bold tracking-wider uppercase">
                    Anushka_Tomar_CV.{activeTab === "markdown" ? "md" : "json"}
                  </span>
                </div>

                {/* Tab Switcher and Copy Button */}
                <div className="flex items-center space-x-3">
                  <div className="flex p-0.5 bg-slate-900 rounded-lg border border-slate-800">
                    <button
                      onClick={() => setActiveTab("markdown")}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        activeTab === "markdown"
                          ? "bg-slate-800 text-white"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Markdown
                    </button>
                    <button
                      onClick={() => setActiveTab("json")}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase transition-all cursor-pointer ${
                        activeTab === "json"
                          ? "bg-slate-800 text-white"
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      JSON Schema
                    </button>
                  </div>

                  <button
                    onClick={handleCopyText}
                    className="p-1.5 rounded-lg border border-slate-800 hover:bg-slate-900 text-slate-400 hover:text-white transition-all cursor-pointer"
                    title="Copy to Clipboard"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              {/* Terminal Content Area */}
              <div className="p-6 h-[340px] overflow-y-auto bg-slate-950 text-slate-300 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                <pre className="whitespace-pre-wrap leading-relaxed">
                  {activeTab === "markdown" ? (
                    <code className="text-indigo-200">
                      {rawMarkdown.trim()}
                    </code>
                  ) : (
                    <code className="text-purple-200">
                      {rawJson.trim()}
                    </code>
                  )}
                </pre>
              </div>

              {/* Terminal Status bar */}
              <div className="bg-slate-900 px-4 py-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/50">
                <div className="flex items-center space-x-4">
                  <span>UTF-8</span>
                  <span>Markdown / JSON</span>
                </div>
                <div className="flex items-center space-x-1 text-indigo-400">
                  <Sparkles size={10} />
                  <span>Interactive Editor Active</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
