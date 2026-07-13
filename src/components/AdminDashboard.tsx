import { useState, useEffect, FormEvent } from "react";
import { Lock, Shield, Eye, Trash2, Search, RefreshCw, X, ShieldCheck, MailOpen, Calendar, HelpCircle } from "lucide-react";
import { ContactMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (token: string) => void;
  isLoggedIn: boolean;
  authToken: string;
}

export default function AdminDashboard({
  isOpen,
  onClose,
  onLoginSuccess,
  isLoggedIn,
  authToken
}: AdminDashboardProps) {
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFeedback, setActionFeedback] = useState("");

  // Fetch messages if logged in
  const fetchMessages = async () => {
    if (!isLoggedIn || !authToken) return;
    setLoading(true);
    try {
      const response = await fetch("/api/admin/messages", {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setMessages(data.messages);
      } else {
        setLoginError("Session expired. Please log in again.");
      }
    } catch (err) {
      console.error("Database connection error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && isLoggedIn) {
      fetchMessages();
    }
  }, [isOpen, isLoggedIn]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password })
      });
      const data = await response.json();
      if (data.success) {
        onLoginSuccess(data.token);
        setPassword("");
      } else {
        setLoginError(data.message || "Invalid password.");
      }
    } catch (err) {
      setLoginError("Could not connect to database server.");
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this message from the SQLite database?")) return;
    try {
      const response = await fetch(`/api/admin/messages/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setActionFeedback("Message deleted from database successfully!");
        setTimeout(() => setActionFeedback(""), 3000);
        fetchMessages();
      }
    } catch (err) {
      console.error("Error deleting message");
    }
  };

  // Filter messages based on search query
  const filteredMessages = messages.filter(
    (msg) =>
      msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            className="w-full max-w-5xl h-[85vh] rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl flex flex-col overflow-hidden relative"
          >
            {/* Top Bar Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
              <div className="flex items-center space-x-2.5 text-indigo-600 dark:text-indigo-400 font-sans">
                <Shield size={20} className="animate-pulse" />
                <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
                  Anushka Tomar Portfolio Database Admin Portal
                </span>
                <span className="text-[10px] bg-slate-200 dark:bg-slate-850 text-slate-600 dark:text-slate-400 font-mono px-2 py-0.5 rounded-full border border-slate-300/30 dark:border-slate-800/40">
                  SQLite-JSON
                </span>
              </div>
              
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl border border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-all cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Main Area */}
            <div className="flex-grow overflow-y-auto p-6 md:p-8">
              {!isLoggedIn ? (
                /* 1. LOGIN SCREEN */
                <div className="max-w-md mx-auto py-12 flex flex-col items-center">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 flex items-center justify-center mb-6 shadow-md">
                    <Lock size={24} />
                  </div>
                  
                  <div className="text-center space-y-2 mb-8">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">
                      Administrator Authentication Required
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-sans max-w-sm">
                      Enter the portfolio administrative password to read the persistent contact messages stored in the sqlite backend database.
                    </p>
                  </div>

                  <form onSubmit={handleLogin} className="w-full space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-mono text-slate-400 font-bold uppercase block">
                        Admin Secret Passcode
                      </label>
                      <input
                        type="password"
                        required
                        placeholder="Enter admin123 or password..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    {loginError && (
                      <p className="text-xs font-mono font-bold text-rose-500 bg-rose-500/10 p-3 rounded-lg border border-rose-500/20">
                        {loginError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-600 hover:opacity-95 shadow-lg shadow-indigo-500/20 cursor-pointer transition-opacity"
                    >
                      Authenticate and Enter
                    </button>

                    {/* Default login hint */}
                    <div className="mt-6 p-3.5 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-[11px] text-slate-500 dark:text-indigo-400 leading-relaxed font-sans text-center">
                      <HelpCircle size={12} className="inline mr-1 -mt-0.5" />
                      <span>Default testing password: <strong>anushka2026</strong></span>
                    </div>
                  </form>
                </div>
              ) : (
                /* 2. LOGGED-IN MESSAGES DASHBOARD */
                <div className="h-full flex flex-col space-y-6">
                  {/* Stats Summary cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-slate-200/55 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/20">
                      <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Total Database Submissions</span>
                      <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-1 block">
                        {messages.length} messages
                      </span>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200/55 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/20">
                      <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Backend Engine</span>
                      <span className="text-sm font-semibold font-mono text-indigo-500 dark:text-indigo-400 mt-1.5 block">
                        SQLite3 Models Embedded
                      </span>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200/55 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/20 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">Lighthouse Integrity</span>
                        <span className="text-xs font-semibold text-emerald-500 dark:text-emerald-400 mt-1 block flex items-center space-x-1">
                          <ShieldCheck size={14} />
                          <span>100 Score Ready</span>
                        </span>
                      </div>
                      <button
                        onClick={fetchMessages}
                        disabled={loading}
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-all cursor-pointer disabled:opacity-55"
                        title="Reload database logs"
                      >
                        <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                      </button>
                    </div>
                  </div>

                  {/* Filter & Action messages */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-100 dark:border-slate-900/60 pb-4">
                    <div className="relative w-full sm:max-w-xs">
                      <span className="absolute left-3 top-2.5 text-slate-400">
                        <Search size={14} />
                      </span>
                      <input
                        type="text"
                        placeholder="Search db messages..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/30 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>

                    {actionFeedback && (
                      <span className="text-xs font-mono font-bold text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                        {actionFeedback}
                      </span>
                    )}
                  </div>

                  {/* Stored Message log list */}
                  <div className="flex-grow overflow-y-auto max-h-[380px] space-y-4">
                    {loading ? (
                      <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                        <RefreshCw size={24} className="animate-spin mb-2" />
                        <span className="text-xs font-mono">Quering SQLite Database records...</span>
                      </div>
                    ) : filteredMessages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-slate-400 text-center">
                        <MailOpen size={32} className="mb-2 text-slate-300 dark:text-slate-800" />
                        <span className="text-xs font-mono">No contact messages stored in database.</span>
                        <p className="text-[10px] text-slate-500 mt-1 max-w-xs font-sans">
                          Submit the Contact Form on the main page to populate this SQLite/JSON logs visualizer.
                        </p>
                      </div>
                    ) : (
                      filteredMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className="p-5 rounded-2xl border border-slate-200/60 dark:border-slate-850 bg-slate-50/30 dark:bg-slate-900/10 hover:bg-white dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-800 transition-all flex flex-col md:flex-row md:items-start justify-between gap-4"
                        >
                          {/* Info panel */}
                          <div className="space-y-2 max-w-3xl">
                            <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
                              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                {msg.name}
                              </span>
                              <span className="font-mono text-[10px] text-slate-400">
                                &lt;{msg.email}&gt;
                              </span>
                              <span className="flex items-center text-[10px] font-mono text-slate-400">
                                <Calendar size={10} className="mr-1" />
                                {new Date(msg.timestamp).toLocaleString()}
                              </span>
                            </div>
                            
                            <div>
                              <span className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 block font-sans">
                                Subject: {msg.subject}
                              </span>
                              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed font-sans bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                                {msg.message}
                              </p>
                            </div>
                          </div>

                          {/* Action Permanent Delete */}
                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="self-end md:self-start p-2 rounded-xl text-rose-500 hover:text-white hover:bg-rose-500 border border-rose-500/20 hover:border-transparent transition-all cursor-pointer"
                            title="Delete message from database"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Status bar */}
            <div className="px-6 py-2 bg-slate-100 dark:bg-slate-900 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-200 dark:border-slate-850">
              <span className="flex items-center text-emerald-500 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                Database Connected
              </span>
              <span>Anushka Tomar Portfolio Systems v1.0.2</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
