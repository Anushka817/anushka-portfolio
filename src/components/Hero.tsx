import { useState, useEffect, useRef, ChangeEvent, MouseEvent } from "react";
import { ArrowRight, Code, Database, Sparkles, Compass, Download, Mail, Award, CheckCircle2, Linkedin, Camera, Trash2 } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const titles = [
    "Full Stack Developer",
    "Data Analytics Enthusiast",
    "AI Learner",
    "Open to Internship"
  ];

  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // Real photograph upload and local persistence
  const [realPhoto, setRealPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Load persisted real photo if it exists
    const savedPhoto = localStorage.getItem("anushka_real_headshot");
    if (savedPhoto) {
      setRealPhoto(savedPhoto);
    }
  }, []);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const base64Data = event.target.result as string;
          setRealPhoto(base64Data);
          localStorage.setItem("anushka_real_headshot", base64Data);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = (e: MouseEvent) => {
    e.stopPropagation();
    setRealPhoto(null);
    localStorage.removeItem("anushka_real_headshot");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullText = titles[currentTextIndex];

    const handleType = () => {
      if (!isDeleting) {
        setDisplayText((prev) => currentFullText.substring(0, prev.length + 1));
        setTypingSpeed(100);

        if (displayText === currentFullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1800);
          return;
        }
      } else {
        setDisplayText((prev) => currentFullText.substring(0, prev.length - 1));
        setTypingSpeed(40);

        if (displayText === "") {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % titles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTextIndex]);

  // Get current decorative icon
  const getDecorativeIcon = () => {
    switch (currentTextIndex) {
      case 0:
        return <Code className="w-5 h-5 text-indigo-500" />;
      case 1:
        return <Database className="w-5 h-5 text-purple-500" />;
      case 2:
        return <Sparkles className="w-5 h-5 text-violet-500" />;
      case 3:
        return <Award className="w-5 h-5 text-emerald-500" />;
      default:
        return <Compass className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors"
    >
      {/* Premium Background Mesh Gradient */}
      <div className="absolute top-[20%] left-[15%] w-[35vw] h-[35vw] bg-indigo-500/10 dark:bg-indigo-650/15 rounded-full blur-[110px] animate-pulse" />
      <div className="absolute bottom-[20%] right-[15%] w-[40vw] h-[40vw] bg-purple-500/10 dark:bg-purple-650/15 rounded-full blur-[130px] animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-20 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Intro Panel */}
        <div className="lg:col-span-7 flex flex-col space-y-8 text-center lg:text-left">
          {/* Top Pill Greetings */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 font-mono text-xs font-semibold tracking-wider uppercase shadow-sm select-none"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span>Welcome to my Digital Space</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 text-emerald-600 dark:text-emerald-300 font-mono text-xs font-bold tracking-wider uppercase shadow-sm select-none"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>🟢 Available for Internship</span>
            </motion.div>
          </div>

          {/* Heading Name */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white"
            >
              Anushka <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 bg-clip-text text-transparent">Tomar</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl font-medium font-sans text-slate-500 dark:text-slate-400"
            >
              3rd Year B.Tech Information Technology Student
            </motion.p>
          </div>

          {/* Typing Effect Container */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center lg:justify-start space-x-3 text-2xl sm:text-3xl font-mono font-bold text-slate-800 dark:text-slate-100 min-h-[48px]"
          >
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-center justify-center">
              {getDecorativeIcon()}
            </div>
            <div className="flex items-center">
              <span>{displayText}</span>
              <span className="w-[3px] h-[32px] bg-indigo-500 ml-1.5 animate-pulse" />
            </div>
          </motion.div>

          {/* Short Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-sans mx-auto lg:mx-0"
          >
            Crafting elegant, modular full-stack solutions with cutting-edge designs, structured data pipelines, and a passion for technology engineering and artificial intelligence.
          </motion.p>

          {/* Action Call to Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a
              href="#contact"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 hover:opacity-95 shadow-lg shadow-indigo-500/25 transition-all text-center flex items-center justify-center space-x-2 group cursor-pointer"
            >
              <Mail size={16} />
              <span>Contact Me</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#resume"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-200 border border-slate-350 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm hover:bg-slate-100 dark:hover:bg-slate-900 transition-all text-center flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>

            <a
              href="#certifications"
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl text-sm font-semibold tracking-wide text-indigo-600 dark:text-indigo-400 hover:underline transition-all text-center flex items-center justify-center space-x-1.5"
            >
              <Award size={16} />
              <span>Certificates</span>
            </a>
          </motion.div>
        </div>

        {/* Right Glowing Avatar Frame - Real Professional Headshot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative"
        >
          {/* Decorative premium radial glowing blobs behind the circle */}
          <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-indigo-500/10 via-purple-500/10 to-pink-500/5 blur-3xl pointer-events-none" />
          
          {/* Circular Frame Container */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[340px] md:h-[340px] rounded-full p-1.5 bg-gradient-to-tr from-indigo-500/30 via-purple-500/25 to-pink-500/20 dark:from-indigo-500/40 dark:via-purple-500/30 dark:to-pink-500/20 shadow-[0_0_40px_rgba(99,102,241,0.15)] dark:shadow-[0_0_50px_rgba(99,102,241,0.25)] flex items-center justify-center overflow-hidden group cursor-pointer"
          >
            {/* Inner ring */}
            <div className="absolute inset-[3px] rounded-full border border-white/40 dark:border-slate-900/40 z-10 pointer-events-none" />

            {/* Glowing sweep overlay glare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none z-20" />

            {/* Hover overlay for upload instructions */}
            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white z-30 pointer-events-none select-none">
              <Camera className="w-8 h-8 mb-2 animate-bounce" />
              <span className="text-xs font-semibold tracking-wide uppercase px-4 text-center">
                {realPhoto ? "Change your photo" : "Upload your real photo"}
              </span>
            </div>

            {/* Circular image cropper */}
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-slate-900 relative">
              <img
                src={realPhoto || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"}
                alt="Anushka Tomar Professional Portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500 ease-out"
              />
            </div>
          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            accept="image/*"
            className="hidden"
          />

          {/* Control tools (Clear button if real photo is active) */}
          <div className="flex items-center gap-3 mt-6">
            {realPhoto && (
              <button
                onClick={handleRemovePhoto}
                className="flex items-center space-x-1 px-3 py-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-mono text-[10px] font-bold uppercase rounded-full border border-rose-500/20 transition-all cursor-pointer"
                title="Reset to default professional portrait"
              >
                <Trash2 size={10} />
                <span>Reset Default</span>
              </button>
            )}

            {/* Core Linked credentials row below headshot */}
            <span className="flex items-center space-x-1 bg-indigo-500/5 px-2.5 py-1 rounded-full border border-indigo-500/10 text-[10px] font-mono font-bold text-slate-400">
              <Linkedin size={10} className="text-indigo-500" />
              <span className="text-slate-500 dark:text-slate-400">LinkedIn Verified</span>
            </span>
            <span className="flex items-center space-x-1 bg-purple-500/5 px-2.5 py-1 rounded-full border border-purple-500/10 text-[10px] font-mono font-bold text-slate-400">
              <CheckCircle2 size={10} className="text-purple-500" />
              <span className="text-slate-500 dark:text-slate-400">Professional Headshot</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* Elegant Bottom Section Separator Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}
