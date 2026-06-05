"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, DollarSign, Clock, ChevronRight } from "lucide-react";

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
}

const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company: "TechNova Solutions",
    location: "Jakarta, Indonesia (Hybrid)",
    type: "Full-time",
    salary: "Rp 15.000.000 - Rp 25.000.000",
    description: "Kami mencari Senior Frontend Developer dengan pengalaman di React dan Next.js untuk membangun antarmuka web skala besar yang dinamis.",
  },
  {
    id: "2",
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Bandung, Indonesia (Remote)",
    type: "Full-time",
    salary: "Rp 10.000.000 - Rp 15.000.000",
    description: "Bergabunglah dengan tim desain kami untuk menciptakan pengalaman pengguna yang memukau dan desain antarmuka yang modern.",
  },
  {
    id: "3",
    title: "Backend Engineer (Go)",
    company: "Fintech Prima",
    location: "Jakarta, Indonesia (On-site)",
    type: "Full-time",
    salary: "Rp 18.000.000 - Rp 30.000.000",
    description: "Bantu kami membangun sistem pembayaran yang skalabel, aman, dan efisien menggunakan bahasa pemrograman Golang.",
  },
];

interface JobListProps {
  onSelectJob: (job: Job) => void;
}

export function JobList({ onSelectJob }: JobListProps) {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Lowongan Pekerjaan</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Temukan karir impian Anda dari daftar lowongan di bawah ini.</p>
      </div>

      <div className="space-y-5">
        {MOCK_JOBS.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.015, y: -2 }}
            className="glass-card rounded-2xl p-6 cursor-pointer group transition-all duration-300 hover:shadow-2xl hover:border-primary-300 dark:hover:border-primary-700"
            onClick={() => onSelectJob(job)}
          >
            <div className="flex flex-col md:flex-row gap-6">
              {/* Mock Company Logo */}
              <div className="hidden md:flex shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-primary-100 dark:from-slate-700 dark:to-slate-800 border border-white/40 dark:border-slate-600 items-center justify-center text-2xl font-bold text-primary-600 dark:text-primary-400 shadow-inner">
                {job.company.charAt(0)}
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors">
                      {job.title}
                    </h3>
                    <div className="text-base font-semibold text-primary-600 dark:text-primary-400 mt-1">
                      {job.company}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50">
                      {job.type}
                    </span>
                    {job.location.includes("Remote") && (
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50">
                        Remote
                      </span>
                    )}
                  </div>
                </div>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-3 line-clamp-2">
                  {job.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-5 pt-4 border-t border-slate-200/50 dark:border-slate-700/50 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <MapPin className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                    </div>
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                      <DollarSign className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                    </div>
                    {job.salary}
                  </div>
                </div>
              </div>

              <div className="flex items-center md:justify-end mt-4 md:mt-0">
                <button className="w-full md:w-auto px-6 py-2.5 rounded-xl bg-white/50 dark:bg-slate-800/50 text-primary-600 dark:text-primary-400 font-semibold flex items-center justify-center gap-2 border border-primary-200 dark:border-primary-900/50 group-hover:bg-primary-600 group-hover:border-primary-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  Lihat Detail
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
