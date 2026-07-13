import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export default function InteractiveGlow() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isMobile, setIsMobile] = useState(true);
  const followerRef = useRef<HTMLDivElement>(null);

  // Scroll Progress Bar Setup
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Check if device is desktop
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkDevice();
    window.addEventListener("resize", checkDevice);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove as any);
    }

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handleMouseMove as any);
    };
  }, [isMobile]);

  return (
    <>
      {/* 1. TOP SCROLL PROGRESS BAR */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* 2. DYNAMIC MOUSE FOLLOWER GLOW (Only on non-mobile) */}
      {!isMobile && (
        <div
          ref={followerRef}
          className="pointer-events-none fixed z-40 w-[400px] h-[400px] rounded-full bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-violet-600/10 blur-[100px] transition-transform duration-500 ease-out"
          style={{
            left: `${mousePos.x - 200}px`,
            top: `${mousePos.y - 200}px`,
            transform: "scale(1)",
          }}
        />
      )}

      {/* 3. COLOURED ANIMATED BACKGROUND BLOBS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Blob 1 */}
        <div 
          className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/15 dark:bg-indigo-950/20 blur-[120px] animate-pulse"
          style={{ animationDuration: "12s" }}
        />
        {/* Blob 2 */}
        <div 
          className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-500/15 dark:bg-purple-950/25 blur-[140px] animate-pulse"
          style={{ animationDuration: "18s", animationDelay: "2s" }}
        />
        {/* Blob 3 */}
        <div 
          className="absolute bottom-[10%] left-[20%] w-[550px] h-[550px] rounded-full bg-violet-500/15 dark:bg-violet-950/20 blur-[130px] animate-pulse"
          style={{ animationDuration: "15s", animationDelay: "4s" }}
        />
      </div>

      {/* Custom Global Scrollbar Injector */}
      <style>{`
        /* Custom Scrollbar styled for premium dark/light modes */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.05);
        }
        .dark ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.4);
        }
        ::-webkit-scrollbar-thumb {
          background: rgba(79, 70, 229, 0.2);
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(124, 58, 237, 0.5);
        }
        
        /* Smooth Scrolling */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </>
  );
}
