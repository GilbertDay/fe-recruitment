"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Auth } from "@/components/Auth";
import { JobList, type Job } from "@/components/JobList";
import { RecruitmentWizard } from "@/components/RecruitmentWizard";
import { AboutUs } from "@/components/AboutUs";
import { CheckCircle2, Briefcase, Building2, LogOut } from "lucide-react";

type ViewState = "auth" | "jobs" | "apply" | "success" | "about";

export default function Home() {
  const [view, setView] = React.useState<ViewState>("auth");
  const [selectedJob, setSelectedJob] = React.useState<Job | null>(null);

  const handleLogin = () => {
    setView("jobs");
  };

  const handleSelectJob = (job: Job) => {
    setSelectedJob(job);
    setView("apply");
  };

  const handleSubmitSuccess = () => {
    setView("success");
  };

  const handleBackToJobs = () => {
    setSelectedJob(null);
    setView("jobs");
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Background Layer (Dots) */}
      <div className="absolute inset-0 z-0 bg-dots opacity-50" />

      {/* Animated Background Ornaments */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
          x: [0, 150, 0],
          y: [0, 50, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-pink-400/40 dark:bg-pink-600/30 blur-[120px] pointer-events-none z-0" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.5, 0.8, 0.5],
          x: [0, -100, 0],
          y: [0, 150, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-400/40 dark:bg-purple-600/30 blur-[120px] pointer-events-none z-0" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.4, 1],
          opacity: [0.4, 0.7, 0.4],
          x: [0, 50, 0],
          y: [0, -100, 0]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[30%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-cyan-400/30 dark:bg-cyan-600/20 blur-[120px] pointer-events-none z-0" 
      />

      {/* Full-screen Glassmorphism Overlay */}
      <div className="absolute inset-0 z-0 backdrop-blur-[60px] bg-white/10 dark:bg-slate-950/10 pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 font-bold text-xl cursor-pointer"
            onClick={() => view !== "auth" && setView("jobs")}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
              R
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
              RekrutGo
            </span>
          </div>

          {view !== "auth" && (
            <div className="hidden md:flex items-center gap-1 p-1 bg-slate-200/50 dark:bg-slate-800/50 rounded-lg border border-slate-300/50 dark:border-slate-700/50">
              <button 
                onClick={() => setView("jobs")}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                  view === "jobs" || view === "apply" || view === "success"
                    ? "bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                <Briefcase className="w-4 h-4" /> Lowongan
              </button>
              <button 
                onClick={() => setView("about")}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                  view === "about"
                    ? "bg-white dark:bg-slate-700 text-primary-600 dark:text-primary-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                <Building2 className="w-4 h-4" /> Tentang Kami
              </button>
            </div>
          )}

          <div className="flex items-center gap-2 md:gap-4">
            <ThemeToggle />
            {view !== "auth" && (
              <button 
                onClick={() => setView("auth")}
                className="p-2 md:px-4 md:py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 relative z-10">
        <AnimatePresence mode="wait">
          {view === "auth" && (
            <motion.div
              key="auth"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Auth onLogin={handleLogin} />
            </motion.div>
          )}

          {view === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <AboutUs />
            </motion.div>
          )}

          {view === "jobs" && (
            <motion.div
              key="jobs"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <JobList onSelectJob={handleSelectJob} />
            </motion.div>
          )}

          {view === "apply" && selectedJob && (
            <motion.div
              key="apply"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <RecruitmentWizard 
                job={selectedJob} 
                onSubmitSuccess={handleSubmitSuccess}
                onBack={handleBackToJobs}
              />
            </motion.div>
          )}

          {view === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6 ring-8 ring-emerald-50 dark:ring-emerald-900/10">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Lamaran Berhasil Dikirim!</h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mb-8">
                Terima kasih telah melamar posisi <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedJob?.title}</span> di <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedJob?.company}</span>. Tim kami akan segera meninjau profil Anda.
              </p>
              <button 
                onClick={handleBackToJobs}
                className="px-6 py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-md shadow-primary-500/20 transition-all hover:shadow-lg"
              >
                Kembali ke Daftar Lowongan
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
