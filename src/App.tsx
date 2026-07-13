import { useState, useEffect } from "react";
import { ThemeProvider } from "./components/ThemeContext";
import InteractiveGlow from "./components/InteractiveGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Timeline from "./components/Timeline";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Connect from "./components/Connect";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import { Sparkles, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem("anushka-admin-authenticated") === "true";
  });
  const [authToken, setAuthToken] = useState(() => {
    return localStorage.getItem("anushka-admin-token") || "";
  });

  // Preloading Screen States
  const [loading, setLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);

  // Preloading count up simulation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (loadPercent < 100) {
      timer = setTimeout(() => {
        // Dynamic increments for a realistic feel
        const increment = Math.floor(Math.random() * 15) + 5;
        setLoadPercent((prev) => Math.min(prev + increment, 100));
      }, 70);
    } else {
      // Small pause before fading out
      timer = setTimeout(() => {
        setLoading(false);
      }, 600);
    }
    return () => clearTimeout(timer);
  }, [loadPercent]);

  const handleAdminLoginSuccess = (token: string) => {
    setIsAdminLoggedIn(true);
    setAuthToken(token);
    localStorage.setItem("anushka-admin-authenticated", "true");
    localStorage.setItem("anushka-admin-token", token);
  };

  return (
    <ThemeProvider>
      <AnimatePresence>
        {loading ? (
          /* LUXURIOUS LOADING SCREEN PRELOADER */
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center text-white"
          >
            {/* Spinning glowing core */}
            <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-indigo-500/20 border-t-indigo-500 animate-spin" style={{ animationDuration: "1.5s" }} />
              <div className="absolute w-16 h-16 rounded-full border border-purple-500/10 border-b-purple-500 animate-spin" style={{ animationDuration: "1s", animationDirection: "reverse" }} />
              <Cpu size={28} className="text-indigo-400 animate-pulse" />
            </div>

            {/* Title */}
            <div className="text-center space-y-1.5 mb-6">
              <h1 className="font-sans font-extrabold text-2xl tracking-widest text-slate-100 uppercase">
                Anushka Tomar
              </h1>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-indigo-400">
                Premium Full Stack Portfolio
              </p>
            </div>

            {/* Percentage Count up */}
            <div className="space-y-2 w-64 text-center">
              <div className="flex justify-between items-center text-xs font-mono text-slate-500 px-1">
                <span>SYSTEM BOOTING</span>
                <span className="font-bold text-slate-300">{loadPercent}%</span>
              </div>
              <div className="w-full h-1 bg-slate-900 border border-slate-850 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 rounded-full transition-all duration-100"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>
            </div>

            {/* Bottom Credit line */}
            <div className="absolute bottom-8 font-mono text-[9px] text-slate-600 flex items-center space-x-1">
              <Sparkles size={10} className="text-indigo-500" />
              <span>Designed with Apple & Linear-inspired aesthetics</span>
            </div>
          </motion.div>
        ) : (
          /* MAIN COMPONENT TREE PORTFOLIO */
          <motion.div
            key="main-portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors font-sans relative"
          >
            {/* Immersive background effects & scrollbar settings */}
            <InteractiveGlow />

            {/* Navigation Header */}
            <Navbar
              onAdminClick={() => setIsAdminOpen(true)}
              isAdminLoggedIn={isAdminLoggedIn}
            />

            {/* Content Sections */}
            <main>
              <Hero />
              <About />
              <Skills />
              <Certifications />
              <Achievements />
              <Timeline />
              <Resume />
              <Connect />
              <Contact />
            </main>

            {/* Footer and Stats panel */}
            <Footer />

            {/* Hidden admin portal database messages panel */}
            <AdminDashboard
              isOpen={isAdminOpen}
              onClose={() => setIsAdminOpen(false)}
              onLoginSuccess={handleAdminLoginSuccess}
              isLoggedIn={isAdminLoggedIn}
              authToken={authToken}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </ThemeProvider>
  );
}
