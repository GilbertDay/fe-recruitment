"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Auth } from "@/components/Auth";
import { JobList, type Job } from "@/components/JobList";
import { RecruitmentWizard } from "@/components/RecruitmentWizard";
import { CheckCircle2 } from "lucide-react";

type ViewState = "auth" | "jobs" | "apply" | "success";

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
      {/* Background Ornaments */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-400/20 dark:bg-primary-900/20 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-400/20 dark:bg-indigo-900/20 blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 font-bold text-xl cursor-pointer"
            onClick={() => view !== "auth" && setView("jobs")}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white">
              R
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
              RekrutGo
            </span>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            {view !== "auth" && (
              <button 
                onClick={() => setView("auth")}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400"
              >
                Logout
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
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white">Lamaran Berhasil Dikirim!</h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-md mb-8">
                Terima kasih telah melamar posisi <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedJob?.title}</span> di <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedJob?.company}</span>. Tim kami akan segera meninjau profil Anda.
              </p>
              <button 
                onClick={handleBackToJobs}
                className="px-6 py-3 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium transition-colors"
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
