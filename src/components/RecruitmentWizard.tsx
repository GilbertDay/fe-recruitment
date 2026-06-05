"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, ChevronRight, ChevronLeft, UploadCloud,
  Plus, Trash2, GraduationCap, Briefcase, Info
} from "lucide-react";
import type { Job } from "./JobList";

interface RecruitmentWizardProps {
  job: Job;
  onSubmitSuccess: () => void;
  onBack: () => void;
}

const STEPS = [
  "Biodata",
  "Pendidikan",
  "Keahlian & Organisasi",
  "Riwayat Kerja",
  "Media Sosial",
  "Review Data",
];

// ─── Types ────────────────────────────────────────────────────────────────────
interface PendidikanEntry {
  id: number;
  institution: string;
  degree: string;
  major: string;
  year: string;
  gpa: string;
}

interface PekerjaanEntry {
  id: number;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

// ─── Input helper ─────────────────────────────────────────────────────────────
const inputCls =
  "w-full p-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-sm";

const labelCls = "block text-sm font-medium mb-1";

// ─── Review Section helper ────────────────────────────────────────────────────
function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="px-4 py-2 bg-primary-50 dark:bg-primary-900/30 border-b border-slate-200 dark:border-slate-700">
        <h4 className="font-semibold text-primary-700 dark:text-primary-400 text-sm">{title}</h4>
      </div>
      <div className="p-4 space-y-1 text-sm">{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-2">
      <span className="text-slate-500 w-36 shrink-0">{label}:</span>
      <span className="font-medium text-slate-800 dark:text-slate-200 break-all">{value}</span>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function RecruitmentWizard({ job, onSubmitSuccess, onBack }: RecruitmentWizardProps) {
  const [currentStep, setCurrentStep] = React.useState(0);

  // Biodata
  const [biodata, setBiodata] = React.useState({
    name: "", email: "", phone: "", birthPlace: "", birthDate: "", address: "", cvFile: null as File | null,
  });

  // Pendidikan – multiple entries
  const [pendidikanList, setPendidikanList] = React.useState<PendidikanEntry[]>([
    { id: Date.now(), institution: "", degree: "", major: "", year: "", gpa: "" },
  ]);

  // Keahlian & Organisasi
  const [keahlian, setKeahlian] = React.useState({ skills: "", organization: "" });

  // Riwayat Kerja – multiple entries
  const [pekerjaanList, setPekerjaanList] = React.useState<PekerjaanEntry[]>([
    { id: Date.now(), company: "", position: "", startDate: "", endDate: "", description: "" },
  ]);

  // Media Sosial
  const [sosmed, setSosmed] = React.useState({ linkedin: "", github: "", portfolio: "" });

  // ── Pendidikan helpers ──
  const addPendidikan = () =>
    setPendidikanList(prev => [...prev, { id: Date.now(), institution: "", degree: "", major: "", year: "", gpa: "" }]);

  const removePendidikan = (id: number) =>
    setPendidikanList(prev => prev.filter(p => p.id !== id));

  const updatePendidikan = (id: number, field: keyof PendidikanEntry, value: string) =>
    setPendidikanList(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));

  // ── Riwayat Kerja helpers ──
  const addPekerjaan = () =>
    setPekerjaanList(prev => [...prev, { id: Date.now(), company: "", position: "", startDate: "", endDate: "", description: "" }]);

  const removePekerjaan = (id: number) =>
    setPekerjaanList(prev => prev.filter(p => p.id !== id));

  const updatePekerjaan = (id: number, field: keyof PekerjaanEntry, value: string) =>
    setPekerjaanList(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));

  // ── Validation ──
  const isStepValid = (): boolean => {
    switch (currentStep) {
      case 0: return !!(biodata.name && biodata.email && biodata.phone);
      case 1: return pendidikanList.every(p => p.institution && p.degree);
      case 2: return !!keahlian.skills;
      case 3: return pekerjaanList.every(p => p.company && p.position);
      case 4: return !!sosmed.linkedin;
      default: return true;
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep(prev => prev + 1);
    else onSubmitSuccess();
  };

  const handlePrev = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Header */}
      <div className="mb-6">
        <button onClick={onBack} className="text-sm text-slate-500 hover:text-primary-600 flex items-center gap-1 mb-2">
          <ChevronLeft className="w-4 h-4" /> Kembali ke lowongan
        </button>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Pendaftaran: {job.title}</h2>
        <p className="text-slate-500 dark:text-slate-400">{job.company}</p>
      </div>

      {/* Stepper */}
      <div className="mb-8">
        <div className="flex justify-between items-start">
          {STEPS.map((step, index) => (
            <div key={step} className="flex flex-col items-center flex-1 relative">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium z-10 transition-all ${
                index < currentStep ? "bg-green-500 text-white" :
                index === currentStep ? "bg-primary-600 text-white ring-4 ring-primary-100 dark:ring-primary-900/30 scale-110" :
                "bg-slate-200 dark:bg-slate-700 text-slate-500"
              }`}>
                {index < currentStep ? <Check className="w-4 h-4" /> : index + 1}
              </div>
              <span className={`text-xs mt-2 text-center hidden md:block ${
                index === currentStep ? "font-semibold text-primary-600 dark:text-primary-400" : "text-slate-500"
              }`}>
                {step}
              </span>
              {index < STEPS.length - 1 && (
                <div className={`absolute top-4 left-1/2 w-full h-[2px] ${
                  index < currentStep ? "bg-green-500" : "bg-slate-200 dark:bg-slate-700"
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Card */}
      <div className="glass-card rounded-2xl p-6 md:p-8 min-h-[420px] flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="flex-1"
          >

            {/* ─── Step 0: Biodata ─── */}
            {currentStep === 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Informasi Biodata</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Nama Lengkap *</label>
                    <input type="text" className={inputCls} value={biodata.name}
                      onChange={e => setBiodata({ ...biodata, name: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Email *</label>
                    <input type="email" className={inputCls} value={biodata.email}
                      onChange={e => setBiodata({ ...biodata, email: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Nomor Telepon *</label>
                    <input type="tel" className={inputCls} value={biodata.phone}
                      onChange={e => setBiodata({ ...biodata, phone: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Tempat Lahir</label>
                    <input type="text" className={inputCls} value={biodata.birthPlace}
                      onChange={e => setBiodata({ ...biodata, birthPlace: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Tanggal Lahir</label>
                    <input type="date" className={inputCls} value={biodata.birthDate}
                      onChange={e => setBiodata({ ...biodata, birthDate: e.target.value })} />
                  </div>
                  <div>
                    <label className={labelCls}>Alamat Domisili</label>
                    <input type="text" className={inputCls} value={biodata.address}
                      onChange={e => setBiodata({ ...biodata, address: e.target.value })} />
                  </div>
                </div>
                <div className="mt-2">
                  <label className={labelCls}>Upload CV / Resume</label>
                  <label className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-6 text-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group flex flex-col items-center">
                    <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-primary-500 mb-2 transition-colors" />
                    {biodata.cvFile ? (
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">{biodata.cvFile.name}</span>
                    ) : (
                      <>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          Drag &amp; drop atau <span className="text-primary-600 font-medium">klik untuk memilih file</span>
                        </p>
                        <p className="text-xs text-slate-400 mt-1">PDF, DOC, DOCX (Maks 5MB)</p>
                      </>
                    )}
                    <input type="file" accept=".pdf,.doc,.docx" className="hidden"
                      onChange={e => setBiodata({ ...biodata, cvFile: e.target.files?.[0] ?? null })} />
                  </label>
                </div>
              </div>
            )}

            {/* ─── Step 1: Pendidikan ─── */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Riwayat Pendidikan</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-1.5">
                    <Info className="w-3.5 h-3.5 text-blue-500" />
                    Anda dapat menambahkan lebih dari satu jenjang pendidikan
                  </div>
                </div>

                <div className="space-y-4">
                  {pendidikanList.map((p, index) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-800/30"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                          <GraduationCap className="w-4 h-4 text-primary-500" />
                          Pendidikan {index + 1}
                        </div>
                        {pendidikanList.length > 1 && (
                          <button type="button" onClick={() => removePendidikan(p.id)}
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="md:col-span-2">
                          <label className={labelCls}>Institusi / Universitas *</label>
                          <input type="text" className={inputCls} value={p.institution}
                            onChange={e => updatePendidikan(p.id, "institution", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Jenjang / Gelar *</label>
                          <select className={inputCls} value={p.degree}
                            onChange={e => updatePendidikan(p.id, "degree", e.target.value)}>
                            <option value="">Pilih Jenjang</option>
                            <option>SD</option>
                            <option>SMP</option>
                            <option>SMA/SMK</option>
                            <option>D1</option>
                            <option>D2</option>
                            <option>D3</option>
                            <option>D4</option>
                            <option>S1</option>
                            <option>S2</option>
                            <option>S3</option>
                            <option>Profesi</option>
                            <option>Spesialis</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelCls}>Jurusan / Program Studi</label>
                          <input type="text" className={inputCls} value={p.major}
                            onChange={e => updatePendidikan(p.id, "major", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Tahun Lulus</label>
                          <input type="text" className={inputCls} placeholder="Contoh: 2022" value={p.year}
                            onChange={e => updatePendidikan(p.id, "year", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>IPK / Nilai (opsional)</label>
                          <input type="text" className={inputCls} placeholder="Contoh: 3.75" value={p.gpa}
                            onChange={e => updatePendidikan(p.id, "gpa", e.target.value)} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <button type="button" onClick={addPendidikan}
                  className="w-full py-2.5 rounded-xl border-2 border-dashed border-primary-300 dark:border-primary-700 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                  <Plus className="w-4 h-4" />
                  Tambah Riwayat Pendidikan
                </button>
              </div>
            )}

            {/* ─── Step 2: Keahlian & Organisasi ─── */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Keahlian &amp; Pengalaman Organisasi</h3>
                <div>
                  <label className={labelCls}>Keahlian Utama (pisahkan dengan koma) *</label>
                  <textarea rows={3} className={inputCls}
                    placeholder="Contoh: React, Next.js, UI/UX Design, Leadership"
                    value={keahlian.skills}
                    onChange={e => setKeahlian({ ...keahlian, skills: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Pengalaman Organisasi</label>
                  <textarea rows={5} className={inputCls}
                    placeholder="Nama organisasi, jabatan, dan tahun..."
                    value={keahlian.organization}
                    onChange={e => setKeahlian({ ...keahlian, organization: e.target.value })} />
                </div>
              </div>
            )}

            {/* ─── Step 3: Riwayat Kerja ─── */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Riwayat Pekerjaan</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-1.5">
                    <Info className="w-3.5 h-3.5 text-blue-500" />
                    Urutkan dari pekerjaan paling baru
                  </div>
                </div>

                <div className="space-y-4">
                  {pekerjaanList.map((p, index) => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 bg-slate-50/50 dark:bg-slate-800/30"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                          <Briefcase className="w-4 h-4 text-primary-500" />
                          Pengalaman Kerja {index + 1}
                        </div>
                        {pekerjaanList.length > 1 && (
                          <button type="button" onClick={() => removePekerjaan(p.id)}
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Nama Perusahaan *</label>
                          <input type="text" className={inputCls} value={p.company}
                            onChange={e => updatePekerjaan(p.id, "company", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Posisi / Jabatan *</label>
                          <input type="text" className={inputCls} value={p.position}
                            onChange={e => updatePekerjaan(p.id, "position", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Tanggal Mulai</label>
                          <input type="month" className={inputCls} value={p.startDate}
                            onChange={e => updatePekerjaan(p.id, "startDate", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Tanggal Selesai <span className="text-slate-400 font-normal">(kosongkan jika masih aktif)</span></label>
                          <input type="month" className={inputCls} value={p.endDate}
                            onChange={e => updatePekerjaan(p.id, "endDate", e.target.value)} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={labelCls}>Deskripsi Pekerjaan</label>
                          <textarea rows={3} className={inputCls}
                            placeholder="Tanggung jawab dan pencapaian..."
                            value={p.description}
                            onChange={e => updatePekerjaan(p.id, "description", e.target.value)} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <button type="button" onClick={addPekerjaan}
                  className="w-full py-2.5 rounded-xl border-2 border-dashed border-primary-300 dark:border-primary-700 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                  <Plus className="w-4 h-4" />
                  Tambah Riwayat Pekerjaan
                </button>
              </div>
            )}

            {/* ─── Step 4: Media Sosial ─── */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Tautan Profil &amp; Portofolio</h3>
                <div>
                  <label className={labelCls}>URL LinkedIn *</label>
                  <input type="url" className={inputCls} placeholder="https://linkedin.com/in/username"
                    value={sosmed.linkedin} onChange={e => setSosmed({ ...sosmed, linkedin: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>URL GitHub</label>
                  <input type="url" className={inputCls} placeholder="https://github.com/username"
                    value={sosmed.github} onChange={e => setSosmed({ ...sosmed, github: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>URL Portofolio / Website Pribadi</label>
                  <input type="url" className={inputCls} placeholder="https://myportfolio.com"
                    value={sosmed.portfolio} onChange={e => setSosmed({ ...sosmed, portfolio: e.target.value })} />
                </div>
              </div>
            )}

            {/* ─── Step 5: Review Data ─── */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Review Data Aplikasi</h3>
                <p className="text-sm text-slate-500">Periksa kembali semua data Anda sebelum mengirimkan lamaran.</p>

                <ReviewSection title="📋 Biodata">
                  <ReviewRow label="Nama Lengkap" value={biodata.name} />
                  <ReviewRow label="Email" value={biodata.email} />
                  <ReviewRow label="Nomor Telepon" value={biodata.phone} />
                  <ReviewRow label="Tempat Lahir" value={biodata.birthPlace} />
                  <ReviewRow label="Tanggal Lahir" value={biodata.birthDate} />
                  <ReviewRow label="Alamat" value={biodata.address} />
                  <ReviewRow label="CV" value={biodata.cvFile ? biodata.cvFile.name : undefined} />
                </ReviewSection>

                <ReviewSection title="🎓 Pendidikan">
                  {pendidikanList.map((p, i) => (
                    <div key={p.id} className={i > 0 ? "pt-3 mt-3 border-t border-slate-200 dark:border-slate-700" : ""}>
                      <p className="font-medium text-slate-700 dark:text-slate-300 mb-1">Pendidikan {i + 1}</p>
                      <ReviewRow label="Institusi" value={p.institution} />
                      <ReviewRow label="Jenjang" value={p.degree} />
                      <ReviewRow label="Jurusan" value={p.major} />
                      <ReviewRow label="Tahun Lulus" value={p.year} />
                      <ReviewRow label="IPK / Nilai" value={p.gpa} />
                    </div>
                  ))}
                </ReviewSection>

                <ReviewSection title="💡 Keahlian & Organisasi">
                  <ReviewRow label="Keahlian" value={keahlian.skills} />
                  <ReviewRow label="Organisasi" value={keahlian.organization} />
                </ReviewSection>

                <ReviewSection title="💼 Riwayat Pekerjaan">
                  {pekerjaanList.map((p, i) => (
                    <div key={p.id} className={i > 0 ? "pt-3 mt-3 border-t border-slate-200 dark:border-slate-700" : ""}>
                      <p className="font-medium text-slate-700 dark:text-slate-300 mb-1">Pekerjaan {i + 1}</p>
                      <ReviewRow label="Perusahaan" value={p.company} />
                      <ReviewRow label="Posisi" value={p.position} />
                      <ReviewRow label="Mulai" value={p.startDate} />
                      <ReviewRow label="Selesai" value={p.endDate || "Masih aktif"} />
                      <ReviewRow label="Deskripsi" value={p.description} />
                    </div>
                  ))}
                </ReviewSection>

                <ReviewSection title="🔗 Media Sosial & Portofolio">
                  <ReviewRow label="LinkedIn" value={sosmed.linkedin} />
                  <ReviewRow label="GitHub" value={sosmed.github} />
                  <ReviewRow label="Portofolio" value={sosmed.portfolio} />
                </ReviewSection>

                <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-sm text-amber-700 dark:text-amber-400">
                  <Info className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>Pastikan semua data sudah benar. Setelah dikirim, data tidak dapat diubah kembali.</span>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-between">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
              currentStep === 0
                ? "opacity-40 cursor-not-allowed text-slate-400"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Sebelumnya
          </button>

          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
              !isStepValid()
                ? "opacity-50 cursor-not-allowed bg-slate-300 dark:bg-slate-700 text-slate-500"
                : "bg-primary-600 hover:bg-primary-700 text-white shadow-md shadow-primary-500/20"
            }`}
          >
            {currentStep === STEPS.length - 1 ? "Kirim Lamaran" : "Selanjutnya"}
            {currentStep < STEPS.length - 1 && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
