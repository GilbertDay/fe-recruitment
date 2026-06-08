"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, ChevronRight, ChevronLeft, UploadCloud,
  Plus, Trash2, GraduationCap, Briefcase, Info,
} from "lucide-react";
import type { Job } from "@/lib/jobs";
import { COMPANY } from "@/lib/jobs";

interface RecruitmentWizardProps {
  job: Job;
  onSubmitSuccess: () => void;
  onBack: () => void;
}

const STEPS = ["Biodata", "Pendidikan", "Keahlian", "Riwayat Kerja", "Profil & Link", "Review"];

interface PendidikanEntry {
  id: number; institution: string; degree: string; major: string; year: string; gpa: string;
}
interface PekerjaanEntry {
  id: number; company: string; position: string; startDate: string; endDate: string; description: string;
}

function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-2.5 border-b" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-raised)" }}>
        <h4 className="text-xs font-bold uppercase tracking-wide" style={{ color: "var(--gold)" }}>{title}</h4>
      </div>
      <div className="p-4 space-y-1.5 text-sm">{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex gap-2">
      <span className="w-36 shrink-0 text-xs" style={{ color: "var(--text-3)" }}>{label}</span>
      <span className="font-medium text-sm break-all" style={{ color: "var(--text)" }}>{value}</span>
    </div>
  );
}

export function RecruitmentWizard({ job, onSubmitSuccess, onBack }: RecruitmentWizardProps) {
  const [currentStep, setCurrentStep] = React.useState(0);

  const [biodata, setBiodata] = React.useState({
    name: "", email: "", phone: "", birthPlace: "", birthDate: "", address: "", cvFile: null as File | null,
  });
  const [pendidikanList, setPendidikanList] = React.useState<PendidikanEntry[]>([
    { id: Date.now(), institution: "", degree: "", major: "", year: "", gpa: "" },
  ]);
  const [keahlian, setKeahlian] = React.useState({ skills: "", organization: "" });
  const [pekerjaanList, setPekerjaanList] = React.useState<PekerjaanEntry[]>([
    { id: Date.now(), company: "", position: "", startDate: "", endDate: "", description: "" },
  ]);
  const [sosmed, setSosmed] = React.useState({ linkedin: "", github: "", portfolio: "" });

  const addPendidikan = () => setPendidikanList(p => [...p, { id: Date.now(), institution: "", degree: "", major: "", year: "", gpa: "" }]);
  const removePendidikan = (id: number) => setPendidikanList(p => p.filter(x => x.id !== id));
  const updatePendidikan = (id: number, field: keyof PendidikanEntry, value: string) =>
    setPendidikanList(p => p.map(x => x.id === id ? { ...x, [field]: value } : x));

  const addPekerjaan = () => setPekerjaanList(p => [...p, { id: Date.now(), company: "", position: "", startDate: "", endDate: "", description: "" }]);
  const removePekerjaan = (id: number) => setPekerjaanList(p => p.filter(x => x.id !== id));
  const updatePekerjaan = (id: number, field: keyof PekerjaanEntry, value: string) =>
    setPekerjaanList(p => p.map(x => x.id === id ? { ...x, [field]: value } : x));

  const isStepValid = () => {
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
    if (currentStep < STEPS.length - 1) setCurrentStep(p => p + 1);
    else onSubmitSuccess();
  };

  const labelCls = "label-xs";

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-medium mb-3 transition-colors"
          style={{ color: "var(--text-3)" }}
        >
          <ChevronLeft className="w-4 h-4" /> Kembali ke detail lowongan
        </button>
        <h1 className="font-serif text-2xl md:text-3xl font-bold mb-1" style={{ color: "var(--text)" }}>
          Lamar: {job.title}
        </h1>
        <p className="text-sm font-medium" style={{ color: "var(--gold)" }}>{COMPANY}</p>
      </div>

      <div className="grid md:grid-cols-[220px_1fr] gap-8 items-start">
        {/* ── Vertical Stepper (desktop) ── */}
        <div className="hidden md:block">
          <div className="sticky top-24">
            <div className="relative pl-7">
              {/* Track line */}
              <div className="absolute left-3 top-3 w-px" style={{ bottom: "12px", backgroundColor: "var(--border)" }}>
                <div
                  className="w-full transition-all duration-500"
                  style={{ height: `${(currentStep / (STEPS.length - 1)) * 100}%`, backgroundColor: "var(--gold)" }}
                />
              </div>

              {STEPS.map((step, i) => (
                <div key={step} className="relative mb-7 flex items-center">
                  {/* Dot */}
                  <div
                    className="absolute -left-7 step-badge"
                    style={{
                      backgroundColor: i < currentStep ? "var(--gold)" : i === currentStep ? "var(--bg)" : "var(--bg-card)",
                      border: `2px solid ${i <= currentStep ? "var(--gold)" : "var(--border)"}`,
                      color: i < currentStep ? "var(--bg)" : i === currentStep ? "var(--gold)" : "var(--text-3)",
                    }}
                  >
                    {i < currentStep ? <Check className="w-3 h-3" /> : <span>{i + 1}</span>}
                  </div>

                  <div className="pl-4 items-center ">
                    <p
                      className="text-sm font-medium"
                      style={{ color: i === currentStep ? "var(--text)" : i < currentStep ? "var(--text-2)" : "var(--text-3)" }}
                    >
                      {step}
                    </p>
                    {/* {i === currentStep && (
                      <p className="text-xs mt-0.5" style={{ color: "var(--gold)" }}>Langkah ini</p>
                    )} */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Mobile Progress ── */}
        <div className="md:hidden">
          {/* rendered inline in the form section below */}
        </div>

        {/* ── Form Area ── */}
        <div>
          {/* Mobile progress */}
          <div className="md:hidden mb-6">
            <div className="flex justify-between items-center mb-2 text-xs" style={{ color: "var(--text-3)" }}>
              <span>Langkah {currentStep + 1} dari {STEPS.length}</span>
              <span className="font-semibold" style={{ color: "var(--text)" }}>{STEPS[currentStep]}</span>
            </div>
            <div className="h-1 rounded-full" style={{ backgroundColor: "var(--border)" }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%`, backgroundColor: "var(--gold)" }}
              />
            </div>
          </div>

          <div className="card p-6 md:p-8 min-h-[440px] flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.22 }}
                className="flex-1"
              >
                {/* ─── Step 0: Biodata ─── */}
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>Informasi Biodata</h2>
                    <div className="gold-line w-10" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                      <div>
                        <label className={labelCls}>Nama Lengkap *</label>
                        <input type="text" className="field" value={biodata.name}
                          onChange={e => setBiodata({ ...biodata, name: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Email *</label>
                        <input type="email" className="field" value={biodata.email}
                          onChange={e => setBiodata({ ...biodata, email: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Nomor Telepon *</label>
                        <input type="tel" className="field" value={biodata.phone}
                          onChange={e => setBiodata({ ...biodata, phone: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Tempat Lahir</label>
                        <input type="text" className="field" value={biodata.birthPlace}
                          onChange={e => setBiodata({ ...biodata, birthPlace: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Tanggal Lahir</label>
                        <input type="date" className="field" value={biodata.birthDate}
                          onChange={e => setBiodata({ ...biodata, birthDate: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Alamat Domisili</label>
                        <input type="text" className="field" value={biodata.address}
                          onChange={e => setBiodata({ ...biodata, address: e.target.value })} />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Upload CV / Resume</label>
                      <label
                        className="flex flex-col items-center justify-center gap-2 mt-1 p-6 rounded-xl border-2 border-dashed cursor-pointer transition-colors"
                        style={{ borderColor: biodata.cvFile ? "var(--gold)" : "var(--border)", backgroundColor: biodata.cvFile ? "rgba(184,128,16,0.04)" : "var(--bg-raised)" }}
                      >
                        <UploadCloud className="w-8 h-8" style={{ color: biodata.cvFile ? "var(--gold)" : "var(--text-3)" }} />
                        {biodata.cvFile ? (
                          <span className="text-sm font-semibold" style={{ color: "var(--gold)" }}>{biodata.cvFile.name}</span>
                        ) : (
                          <>
                            <p className="text-sm" style={{ color: "var(--text-2)" }}>
                              Drag & drop atau <span style={{ color: "var(--gold)" }}>klik untuk pilih file</span>
                            </p>
                            <p className="text-xs" style={{ color: "var(--text-3)" }}>PDF, DOC, DOCX (maks 5MB)</p>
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
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>Riwayat Pendidikan</h2>
                      <span className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border" style={{ borderColor: "var(--border)", color: "var(--text-3)" }}>
                        <Info className="w-3 h-3" /> Bisa lebih dari satu
                      </span>
                    </div>
                    <div className="gold-line w-10" />

                    {pendidikanList.map((p, index) => (
                      <motion.div key={p.id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                        className="border rounded-xl p-5" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-raised)" }}>
                        <div className="flex items-center justify-between mb-4">
                          <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text)" }}>
                            <GraduationCap className="w-4 h-4" style={{ color: "var(--gold)" }} />
                            Pendidikan {index + 1}
                          </span>
                          {pendidikanList.length > 1 && (
                            <button type="button" onClick={() => removePendidikan(p.id)}
                              className="p-1.5 rounded-lg transition-colors" style={{ color: "var(--text-3)" }}>
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                          <div className="md:col-span-2">
                            <label className={labelCls}>Institusi / Universitas *</label>
                            <input type="text" className="field" value={p.institution}
                              onChange={e => updatePendidikan(p.id, "institution", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Jenjang / Gelar *</label>
                            <select className="field" value={p.degree}
                              onChange={e => updatePendidikan(p.id, "degree", e.target.value)}>
                              <option value="">Pilih Jenjang</option>
                              {["SD", "SMP", "SMA/SMK", "D1", "D2", "D3", "D4", "S1", "S2", "S3", "Profesi", "Spesialis"].map(d => (
                                <option key={d}>{d}</option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className={labelCls}>Jurusan / Program Studi</label>
                            <input type="text" className="field" value={p.major}
                              onChange={e => updatePendidikan(p.id, "major", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Tahun Lulus</label>
                            <input type="text" className="field" placeholder="2022" value={p.year}
                              onChange={e => updatePendidikan(p.id, "year", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>IPK / Nilai (opsional)</label>
                            <input type="text" className="field" placeholder="3.75" value={p.gpa}
                              onChange={e => updatePendidikan(p.id, "gpa", e.target.value)} />
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    <button type="button" onClick={addPendidikan}
                      className="w-full py-3 rounded-xl border-2 border-dashed text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                      style={{ borderColor: "var(--gold)", color: "var(--gold)", backgroundColor: "transparent" }}>
                      <Plus className="w-4 h-4" /> Tambah Riwayat Pendidikan
                    </button>
                  </div>
                )}

                {/* ─── Step 2: Keahlian ─── */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>Keahlian &amp; Organisasi</h2>
                    <div className="gold-line w-10" />
                    <div>
                      <label className={labelCls}>Keahlian Utama (pisahkan dengan koma) *</label>
                      <textarea className="field" rows={3}
                        placeholder="Contoh: React, Next.js, UI/UX Design, Leadership"
                        value={keahlian.skills}
                        onChange={e => setKeahlian({ ...keahlian, skills: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>Pengalaman Organisasi</label>
                      <textarea className="field" rows={5}
                        placeholder="Nama organisasi, jabatan, dan tahun..."
                        value={keahlian.organization}
                        onChange={e => setKeahlian({ ...keahlian, organization: e.target.value })} />
                    </div>
                  </div>
                )}

                {/* ─── Step 3: Riwayat Kerja ─── */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>Riwayat Pekerjaan</h2>
                      <span className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border" style={{ borderColor: "var(--border)", color: "var(--text-3)" }}>
                        <Info className="w-3 h-3" /> Paling baru dahulu
                      </span>
                    </div>
                    <div className="gold-line w-10" />

                    {pekerjaanList.map((p, index) => (
                      <motion.div key={p.id} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                        className="border rounded-xl p-5" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-raised)" }}>
                        <div className="flex items-center justify-between mb-4">
                          <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text)" }}>
                            <Briefcase className="w-4 h-4" style={{ color: "var(--gold)" }} />
                            Pengalaman Kerja {index + 1}
                          </span>
                          {pekerjaanList.length > 1 && (
                            <button type="button" onClick={() => removePekerjaan(p.id)}
                              className="p-1.5 rounded-lg" style={{ color: "var(--text-3)" }}>
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                          <div>
                            <label className={labelCls}>Nama Perusahaan *</label>
                            <input type="text" className="field" value={p.company}
                              onChange={e => updatePekerjaan(p.id, "company", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Posisi / Jabatan *</label>
                            <input type="text" className="field" value={p.position}
                              onChange={e => updatePekerjaan(p.id, "position", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Tanggal Mulai</label>
                            <input type="month" className="field" value={p.startDate}
                              onChange={e => updatePekerjaan(p.id, "startDate", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Tanggal Selesai <span style={{ color: "var(--text-3)", fontWeight: 400 }}>(kosongkan jika masih aktif)</span></label>
                            <input type="month" className="field" value={p.endDate}
                              onChange={e => updatePekerjaan(p.id, "endDate", e.target.value)} />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelCls}>Deskripsi Pekerjaan</label>
                            <textarea className="field" rows={3}
                              placeholder="Tanggung jawab dan pencapaian..."
                              value={p.description}
                              onChange={e => updatePekerjaan(p.id, "description", e.target.value)} />
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    <button type="button" onClick={addPekerjaan}
                      className="w-full py-3 rounded-xl border-2 border-dashed text-sm font-semibold flex items-center justify-center gap-2"
                      style={{ borderColor: "var(--gold)", color: "var(--gold)" }}>
                      <Plus className="w-4 h-4" /> Tambah Riwayat Pekerjaan
                    </button>
                  </div>
                )}

                {/* ─── Step 4: Profil & Link ─── */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>Profil &amp; Tautan</h2>
                    <div className="gold-line w-10" />
                    <div>
                      <label className={labelCls}>URL LinkedIn *</label>
                      <input type="url" className="field" placeholder="https://linkedin.com/in/username"
                        value={sosmed.linkedin} onChange={e => setSosmed({ ...sosmed, linkedin: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>URL GitHub</label>
                      <input type="url" className="field" placeholder="https://github.com/username"
                        value={sosmed.github} onChange={e => setSosmed({ ...sosmed, github: e.target.value })} />
                    </div>
                    <div>
                      <label className={labelCls}>URL Portofolio / Website Pribadi</label>
                      <input type="url" className="field" placeholder="https://myportfolio.com"
                        value={sosmed.portfolio} onChange={e => setSosmed({ ...sosmed, portfolio: e.target.value })} />
                    </div>
                  </div>
                )}

                {/* ─── Step 5: Review ─── */}
                {currentStep === 5 && (
                  <div className="space-y-4">
                    <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>Review Data</h2>
                    <div className="gold-line w-10" />
                    <p className="text-sm" style={{ color: "var(--text-3)" }}>Periksa kembali semua data sebelum mengirim.</p>

                    <ReviewSection title="Biodata">
                      <ReviewRow label="Nama Lengkap" value={biodata.name} />
                      <ReviewRow label="Email" value={biodata.email} />
                      <ReviewRow label="Telepon" value={biodata.phone} />
                      <ReviewRow label="Tempat Lahir" value={biodata.birthPlace} />
                      <ReviewRow label="Tanggal Lahir" value={biodata.birthDate} />
                      <ReviewRow label="Alamat" value={biodata.address} />
                      <ReviewRow label="CV" value={biodata.cvFile?.name} />
                    </ReviewSection>

                    <ReviewSection title="Pendidikan">
                      {pendidikanList.map((p, i) => (
                        <div key={p.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                          <p className="text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>Pendidikan {i + 1}</p>
                          <ReviewRow label="Institusi" value={p.institution} />
                          <ReviewRow label="Jenjang" value={p.degree} />
                          <ReviewRow label="Jurusan" value={p.major} />
                          <ReviewRow label="Tahun Lulus" value={p.year} />
                        </div>
                      ))}
                    </ReviewSection>

                    <ReviewSection title="Keahlian & Organisasi">
                      <ReviewRow label="Keahlian" value={keahlian.skills} />
                      <ReviewRow label="Organisasi" value={keahlian.organization} />
                    </ReviewSection>

                    <ReviewSection title="Riwayat Pekerjaan">
                      {pekerjaanList.map((p, i) => (
                        <div key={p.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                          <p className="text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>Pekerjaan {i + 1}</p>
                          <ReviewRow label="Perusahaan" value={p.company} />
                          <ReviewRow label="Posisi" value={p.position} />
                          <ReviewRow label="Periode" value={`${p.startDate} – ${p.endDate || "Sekarang"}`} />
                        </div>
                      ))}
                    </ReviewSection>

                    <ReviewSection title="Profil & Tautan">
                      <ReviewRow label="LinkedIn" value={sosmed.linkedin} />
                      <ReviewRow label="GitHub" value={sosmed.github} />
                      <ReviewRow label="Portofolio" value={sosmed.portfolio} />
                    </ReviewSection>

                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl border text-sm"
                      style={{ borderColor: "#ffc107", backgroundColor: "#fff8e1", color: "#856404" }}>
                      <Info className="w-4 h-4 mt-0.5 shrink-0" />
                      Pastikan semua data sudah benar. Setelah dikirim, data tidak dapat diubah.
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-8 pt-5 flex justify-between items-center border-t" style={{ borderColor: "var(--border)" }}>
              <button
                onClick={() => currentStep > 0 && setCurrentStep(p => p - 1)}
                disabled={currentStep === 0}
                className="flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: currentStep === 0 ? "var(--text-3)" : "var(--text-2)", cursor: currentStep === 0 ? "not-allowed" : "pointer" }}
              >
                <ChevronLeft className="w-4 h-4" /> Sebelumnya
              </button>

              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="btn-gold text-sm"
              >
                {currentStep === STEPS.length - 1 ? "Kirim Lamaran" : "Selanjutnya"}
                {currentStep < STEPS.length - 1 && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
