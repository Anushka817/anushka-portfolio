import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { Mail, Send, Copy, Check, Clock, MapPin, Sparkles, AlertCircle, MessageSquareShare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ToastMessage } from "../types";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Live India standard time clock
  const [indiaTime, setIndiaTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setIndiaTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerToast = (text: string, type: "success" | "error" | "info" = "success") => {
    const newToast = {
      id: "toast_" + Date.now(),
      type,
      text
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("anushka2022172@gmail.com");
    setCopiedEmail(true);
    triggerToast("Email copied to clipboard!", "success");
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorText("");
    setSuccess(false);

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    // Form validation for empty/whitespace fields
    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorText("All fields are required. Please fill out all empty fields.");
      triggerToast("Please fill out all fields.", "error");
      setLoading(false);
      return;
    }

    // Form validation for invalid email address
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorText("Please enter a valid email address (e.g., you@domain.com).");
      triggerToast("Invalid email address.", "error");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage
        })
      });
      const data = await response.json();

      if (data.success) {
        setSuccess(true);
        triggerToast("Message sent successfully!", "success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorText(data.message || "Submission failed.");
        triggerToast(data.message || "Error submitting message.", "error");
      }
    } catch (err) {
      setErrorText("Could not connect to database backend server.");
      triggerToast("Server connection error.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="absolute left-[10%] bottom-[10%] w-[350px] h-[350px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase mb-4">
            <Mail size={12} />
            <span>Connect with Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Get in <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            Have an internship role, an open-source project, or a technical query? Drop a message directly to my SQLite server database!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel info cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Info Card */}
            <div className="p-8 rounded-3xl border border-slate-200/50 dark:border-slate-850 bg-white/60 dark:bg-slate-900/40 backdrop-blur-md relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl" />

              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-sans tracking-tight mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {/* 1. Direct Email */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-inner text-violet-500">
                    <Mail size={18} />
                  </div>
                  <div className="flex-grow min-w-0">
                    <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Email</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 font-mono block truncate">
                      anushka2022172@gmail.com
                    </span>
                  </div>
                  
                  {/* Email Copy action */}
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-all cursor-pointer shrink-0"
                    title="Copy Email ID"
                  >
                    {copiedEmail ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* 2. Location */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-inner text-indigo-500">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Location</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Gwalior, Madhya Pradesh, India</span>
                  </div>
                </div>

                {/* 3. Status */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-inner text-emerald-500">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Status</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Open to Internship Opportunities
                    </span>
                  </div>
                </div>

                {/* 4. Live India clock */}
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 shadow-inner text-purple-500">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Local Time (IST)</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 font-mono">
                      {indiaTime || "05:30 PM (Asia/Kolkata)"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center space-x-2 text-xs font-mono text-emerald-500">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Active and open to technical interview invites</span>
              </div>
            </div>

            {/* Premium feature highlight */}
            <div className="p-6 rounded-2xl bg-gradient-to-tr from-slate-100/50 to-indigo-500/5 dark:from-slate-900/20 dark:to-purple-500/5 border border-slate-200/30 dark:border-slate-800/40 text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
              <MessageSquareShare size={14} className="text-indigo-500 mb-2" />
              <span><strong>Backend SQLite Integration</strong>: Unlike mock static pages, submissions made here are stored directly on the container filesystem database, available for inspection in the <strong>DB Admin</strong> portal above.</span>
            </div>
          </div>

          {/* Right Contact Form panel */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/30 backdrop-blur-sm shadow-xl">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Two field grid (Name & Email) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Anushka Tomar"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider">
                      Your Email ID
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="anushka2022172@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider">
                    Subject Heading
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Internship Opportunity / Collaboration / Project Discussion"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-slate-400 font-bold uppercase block tracking-wider">
                    Detailed Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={8}
                    placeholder={`Hello Anushka,\n\nI came across your portfolio and would like to discuss an internship, collaboration, project, or career opportunity with you.\n\nPlease share a convenient time to connect.\n\nLooking forward to hearing from you.`}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
                </div>

                {/* Form feedback status alerts */}
                {success && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-semibold flex items-center space-x-2">
                    <Sparkles size={16} />
                    <span>Thank you! Your message has been sent successfully. I will get back to you as soon as possible.</span>
                  </div>
                )}

                {errorText && (
                  <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-semibold flex items-center space-x-2">
                    <AlertCircle size={16} />
                    <span>{errorText}</span>
                  </div>
                )}

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 hover:opacity-95 shadow-lg shadow-indigo-500/20 cursor-pointer flex items-center justify-center space-x-2 transition-opacity disabled:opacity-55"
                >
                  <Send size={14} />
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>

      {/* Floating global toasts wrapper */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={`p-4 rounded-xl border text-xs font-semibold flex items-center space-x-2 shadow-lg backdrop-blur-sm pointer-events-auto max-w-sm ${
                toast.type === "success"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400"
              }`}
            >
              <span>{toast.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </section>
  );
}
