import { useState } from "react";
import { Award, Calendar, ExternalLink, ShieldCheck, Sparkles, X, ChevronRight, FileCheck2 } from "lucide-react";
import { Certificate } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function Certifications() {
  const certificates: Certificate[] = [
    {
      id: "deloitte-forage",
      title: "Data Analytics Job Simulation",
      organization: "Deloitte (via Forage)",
      issueDate: "July 11th, 2026",
      credentialId: "etMdvzv2pRR69E6Ad",
      image: "bg-gradient-to-tr from-emerald-500/10 to-teal-500/30 border-emerald-500/20",
      skillsLearned: ["Data Analysis", "Forensic Technology", "Simulation Analysis", "Presentation Delivery", "Critical Thinking"],
      link: "https://www.theforage.com/"
    },
    {
      id: "college-volunteering-cert",
      title: "College Volunteering Certificate",
      organization: "Amity University Gwalior",
      issueDate: "2024 - Present",
      credentialId: "AUG-VOL-2024",
      image: "bg-gradient-to-tr from-indigo-500/10 to-purple-500/30 border-indigo-500/20",
      skillsLearned: ["Event Management", "Team Leadership", "Logistics Coordination", "Public Relations", "Problem Solving"],
      link: "#"
    }
  ];

  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section
      id="certifications"
      className="py-24 bg-white dark:bg-slate-950 transition-colors relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-semibold uppercase mb-4">
            <ShieldCheck size={12} />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-slate-900 dark:text-white tracking-tight">
            Professional <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-sans">
            Recognitions and skill credentials earned from industry leaders during my engineering studies.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="group p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 bg-slate-50/40 dark:bg-slate-900/20 hover:bg-white dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-750 transition-all shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 flex flex-col sm:flex-row gap-6 items-start hover:-translate-y-1 duration-300"
            >
              {/* Graphic Credential Badge Placeholder */}
              <div className={`w-full sm:w-32 h-32 rounded-2xl flex flex-col items-center justify-center border text-slate-800 dark:text-white flex-shrink-0 relative overflow-hidden shadow-inner ${
                cert.id === "deloitte-forage"
                  ? "bg-slate-950 border-emerald-500/30"
                  : cert.id === "college-volunteering-cert"
                  ? "bg-slate-950 border-indigo-500/30"
                  : cert.image
              }`}>
                {/* Visual Glass Ring */}
                <div className="absolute -top-6 -left-6 w-20 h-20 rounded-full border border-white/15 dark:border-white/5 bg-white/5 dark:bg-white/5 backdrop-blur-sm" />
                <div className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full border border-white/15 dark:border-white/5 bg-white/5 dark:bg-white/5 backdrop-blur-sm" />
                
                {cert.id === "deloitte-forage" ? (
                  <div className="flex flex-col items-center justify-center z-10 text-center px-2 select-none">
                    <div className="font-sans font-black text-base tracking-tight text-white flex items-center">
                      Deloitte<span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5"></span>
                    </div>
                    <span className="font-mono text-[7px] font-bold tracking-widest text-emerald-400 uppercase mt-1">
                      Data Analytics
                    </span>
                  </div>
                ) : cert.id === "college-volunteering-cert" ? (
                  <div className="flex flex-col items-center justify-center z-10 text-center px-2 select-none">
                    <span className="font-sans font-black text-xs tracking-tight text-indigo-400 uppercase">
                      AMITY
                    </span>
                    <span className="font-mono text-[6px] font-bold tracking-widest text-indigo-300 uppercase mt-1">
                      GWALIOR
                    </span>
                    <span className="font-mono text-[7px] text-slate-400 mt-2">
                      Volunteering
                    </span>
                  </div>
                ) : (
                  <>
                    <FileCheck2 size={36} className="text-indigo-500 dark:text-indigo-300 relative z-10 animate-pulse" style={{ animationDuration: "3s" }} />
                    <span className="font-mono text-[9px] font-bold tracking-wider text-slate-400 mt-2 relative z-10 uppercase">
                      Credential
                    </span>
                  </>
                )}
              </div>

              {/* Text Info */}
              <div className="flex-grow flex flex-col h-full justify-between w-full">
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-xs font-mono font-bold uppercase text-indigo-500 dark:text-indigo-400">
                      {cert.organization}
                    </span>
                    <span className="text-[9px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-150 dark:border-emerald-900/30 px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0 select-none">
                      <span className="relative flex h-1 w-1">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1 w-1 bg-emerald-500"></span>
                      </span>
                      Verified
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white font-sans mt-1.5 tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {cert.title}
                  </h3>
                  
                  {/* Calendar Row */}
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400 dark:text-slate-500 mt-2 font-mono">
                    <Calendar size={12} />
                    <span>Issued: {cert.issueDate}</span>
                  </div>
                </div>

                {/* Bottom View button with beautiful micro-hover */}
                <div className="pt-4 flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
                  <span className="text-xs font-mono text-slate-400/80 font-bold truncate max-w-[150px]">
                    ID: {cert.credentialId}
                  </span>
                  
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="flex items-center space-x-1 text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 px-3 py-1.5 rounded-lg hover:shadow-md transition-all cursor-pointer shrink-0"
                  >
                    <span>View Certificate</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Credential Modal / Lightbox Overlay */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm cursor-pointer"
              onClick={() => setSelectedCert(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 sm:p-8 relative overflow-hidden cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Floating blur blobs */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-6 right-6 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer transition-colors z-10"
                >
                  <X size={16} />
                </button>

                {/* Modal Title */}
                <div className="flex items-center space-x-2.5 text-indigo-500 dark:text-indigo-400 font-mono text-xs font-bold uppercase mb-2">
                  <Award size={14} />
                  <span>Verified Completion Preview</span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-sans tracking-tight pr-8">
                  {selectedCert.title}
                </h3>
                <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                  {selectedCert.organization}
                </p>

                {/* VISUAL CERTIFICATE EMBED replica */}
                <div className="my-5 border border-slate-200/60 dark:border-slate-800 rounded-2xl bg-white text-slate-900 p-5 font-sans relative shadow-inner overflow-hidden text-left select-none">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-xl pointer-events-none" />
                  
                  {/* Elegant double border frame */}
                  <div className="border border-slate-100 p-4 rounded-xl relative">
                    <div className="flex justify-between items-start mb-4">
                      {/* Brand Logo Rendering */}
                      {selectedCert.id === "deloitte-forage" ? (
                        <div className="font-sans font-black text-lg tracking-tight text-slate-900">
                          Deloitte<span className="inline-block w-2 h-2 rounded-full bg-emerald-500 ml-0.5"></span>
                        </div>
                      ) : selectedCert.id === "college-volunteering-cert" ? (
                        <div className="font-sans font-extrabold text-sm tracking-wide text-indigo-900 flex items-center gap-1">
                          Amity Gwalior
                        </div>
                      ) : (
                        <div className="font-sans font-extrabold text-sm tracking-wide text-indigo-600 flex items-center gap-1">
                          <Sparkles size={12} className="text-indigo-500 animate-spin" style={{ animationDuration: "12s" }} />
                          <span>COHORT CREDENTIAL</span>
                        </div>
                      )}
                      
                      {/* Verification Status badge */}
                      <span className="text-[8px] font-mono font-bold uppercase text-emerald-600 bg-emerald-50 border border-emerald-150 px-2 py-0.5 rounded flex items-center gap-1">
                        <span className="relative flex h-1 w-1">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1 w-1 bg-emerald-500"></span>
                        </span>
                        Verified Certificate
                      </span>
                    </div>

                    <div className="space-y-3 text-center">
                      <h4 className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">Certificate of Completion</h4>
                      
                      <div className="py-1">
                        <p className="text-[8px] text-slate-400 font-mono tracking-wider">THIS IS PROUDLY CONFERRED TO</p>
                        <p className="text-lg font-black text-slate-900 font-serif tracking-tight mt-0.5">Anushka Tomar</p>
                      </div>
                      
                      <p className="text-[11px] text-slate-600 max-w-sm mx-auto leading-relaxed">
                        For successfully completing the practical tasks in <strong className="text-slate-800">{selectedCert.id === "deloitte-forage" ? "Data analysis & Forensic technology" : selectedCert.title}</strong>.
                      </p>
                    </div>

                    {/* Signatory & Tasks Row */}
                    <div className="mt-5 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[9px] text-slate-500 font-mono">
                      <div>
                        <span className="block font-bold text-slate-400 text-[7px] uppercase tracking-wider">PRACTICAL DOMAINS</span>
                        <ul className="list-disc pl-3 mt-1 space-y-0.5 text-left text-slate-600">
                          {selectedCert.id === "deloitte-forage" ? (
                            <>
                              <li>Data analysis</li>
                              <li>Forensic technology</li>
                            </>
                          ) : (
                            selectedCert.skillsLearned.slice(0, 2).map(skill => (
                              <li key={skill}>{skill}</li>
                            ))
                          )}
                        </ul>
                      </div>
                      <div className="text-right flex flex-col justify-end items-end">
                        <span className="block font-bold text-slate-400 text-[7px] uppercase tracking-wider">AUTHORIZED SIGNATORY</span>
                        {selectedCert.id === "deloitte-forage" ? (
                          <>
                            <div className="mt-1 font-serif text-slate-800 text-xs italic tracking-wide">Tina McCreery</div>
                            <span className="text-[7px] text-slate-400 scale-95 origin-right">Chief Human Resources Officer, Deloitte</span>
                          </>
                        ) : (
                          <>
                            <div className="mt-1 font-serif text-slate-800 text-xs italic tracking-wide">Credential System</div>
                            <span className="text-[7px] text-slate-400 scale-95 origin-right">Issuer Verification Hub</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Verification hash keys */}
                    <div className="mt-3 pt-2 border-t border-dashed border-slate-150 flex justify-between items-center text-[7px] text-slate-400 font-mono">
                      <span>Enrollment Verification Code: {selectedCert.credentialId}</span>
                      <span>Issued via Forage Provider</span>
                    </div>
                  </div>
                </div>

                {/* Timeline and Credential IDs */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-100 dark:border-slate-800/60 py-3.5 my-4 text-xs font-mono text-slate-600 dark:text-slate-400">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Issue Date</span>
                    <span className="font-semibold text-slate-950 dark:text-white">{selectedCert.issueDate}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider mb-0.5">Verification Code</span>
                    <span className="font-semibold text-slate-950 dark:text-white truncate block max-w-[180px]">{selectedCert.credentialId}</span>
                  </div>
                </div>

                {/* Skills Highlight */}
                <div className="space-y-2 mb-6">
                  <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase tracking-wider">
                    Skills Verified
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCert.skillsLearned.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/15 text-indigo-600 dark:text-indigo-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Verification Button */}
                <a
                  href={selectedCert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 shadow-md flex items-center justify-center space-x-2 transition-opacity"
                >
                  <span>Verify at Issuer Portal</span>
                  <ExternalLink size={14} />
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
