"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Building2, Users, Target, Zap } from "lucide-react";

export function AboutUs() {
  const stats = [
    { label: "Karyawan", value: "500+", icon: Users },
    { label: "Tahun Pengalaman", value: "12+", icon: Zap },
    { label: "Kantor Cabang", value: "8", icon: Building2 },
    { label: "Proyek Sukses", value: "1000+", icon: Target },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Tentang Perusahaan Kami</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Kami adalah perusahaan teknologi terdepan yang berfokus pada inovasi digital dan transformasi bisnis. Misi kami adalah membangun solusi yang memberdayakan masyarakat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-primary-700 dark:text-primary-400 mb-4">Visi Kami</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              Menjadi pionir dalam menyediakan teknologi inovatif yang menghubungkan, mempermudah, dan meningkatkan kualitas hidup jutaan orang di seluruh dunia.
            </p>
          </div>
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-indigo-700 dark:text-indigo-400 mb-4">Misi Kami</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              Membangun produk dengan standar kualitas tertinggi, memberdayakan talenta lokal, dan memberikan dampak positif yang berkelanjutan bagi lingkungan dan masyarakat.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-8">Pencapaian Kami</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="glass-card rounded-xl p-6 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Budaya Kerja Kami</h3>
            <p className="text-slate-600 dark:text-slate-300">
              Kami percaya bahwa lingkungan kerja yang inklusif, kolaboratif, dan fleksibel adalah kunci inovasi. Bergabunglah bersama kami dan wujudkan potensi terbaik Anda.
            </p>
          </div>
          <div className="w-full md:w-1/3 aspect-video rounded-xl bg-gradient-to-br from-indigo-300 to-purple-400 dark:from-indigo-900 dark:to-purple-900 overflow-hidden relative">
            <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
            {/* Placeholder for actual image */}
            <div className="absolute inset-0 flex items-center justify-center text-white/80 font-medium">Tim Kami</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
