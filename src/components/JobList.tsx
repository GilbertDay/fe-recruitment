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

      <div className="space-y-4">
        {MOCK_JOBS.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.01 }}
            className="glass-card rounded-xl p-6 cursor-pointer group"
            onClick={() => onSelectJob(job)}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-primary-600 dark:text-primary-400 group-hover:text-primary-700 dark:group-hover:text-primary-300 transition-colors">
                  {job.title}
                </h3>
                <div className="text-lg font-medium text-slate-700 dark:text-slate-300 mt-1">
                  {job.company}
                </div>
                
                <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {job.type}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4" />
                    {job.salary}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end">
                <button className="px-6 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium flex items-center gap-2 group-hover:bg-primary-600 group-hover:text-white transition-all">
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
