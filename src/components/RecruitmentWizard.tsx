"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, ChevronRight, ChevronLeft,
  Plus, Trash2, GraduationCap, Briefcase, Info,
  HeartHandshake, FolderGit2, Award, Globe,
} from "lucide-react";
import type { Job } from "@/lib/jobs";
import { COMPANY } from "@/lib/jobs";
import type { ParsedCv } from "@/types/cv";

interface RecruitmentWizardProps {
  job: Job;
  onSubmitSuccess: () => void;
  onBack: () => void;
  initialData?: ParsedCv;
}

const STEPS = [
  "Biodata",
  "Pendidikan",
  "Pengalaman",
  "Aktivitas & Proyek",
  "Keahlian & Bahasa",
  "Sertifikasi",
  "Profil & Link",
  "Review",
];

/* ── Entry interfaces ── */
interface PendidikanEntry {
  id: number; institution: string; degree: string; field_of_study: string; period: string; details: string;
}
interface ExperienceEntry {
  id: number; title: string; company: string; period: string; location: string; details: string;
}
interface VolunteeringEntry {
  id: number; organization: string; role: string; period: string; location: string; details: string;
}
interface ProjectEntry {
  id: number; name: string; role: string; period: string; details: string;
}
interface LanguageEntry {
  id: number; language: string; proficiency: string;
}
interface CertificationEntry {
  id: number; name: string; issuer: string; period: string; credential_id: string; details: string;
}
interface AwardEntry {
  id: number; title: string; organization: string; period: string; details: string;
}

const SUBMIT_URL = "/api/applicants";

/* ── Helpers ── */
function joinDetails(arr: string[]): string { return arr.join("\n"); }
function splitField(s: string): string[] { return s.split(",").map(x => x.trim()).filter(Boolean); }
function splitDetails(s: string): string[] { return s.split("\n").map(x => x.trim()).filter(Boolean); }
function newId() { return Date.now() + Math.random(); }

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

function SectionHeader({ label, count }: { label: string; count?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>{label}</h2>
      {count && (
        <span className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border" style={{ borderColor: "var(--border)", color: "var(--text-3)" }}>
          <Info className="w-3 h-3" /> {count}
        </span>
      )}
    </div>
  );
}

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick}
      className="w-full py-3 rounded-xl border-2 border-dashed text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
      style={{ borderColor: "var(--gold)", color: "var(--gold)", backgroundColor: "transparent" }}>
      <Plus className="w-4 h-4" /> {label}
    </button>
  );
}

function EntryCard({ title, icon, onRemove, children }: {
  title: string; icon: React.ReactNode; onRemove?: () => void; children: React.ReactNode;
}) {
  return (
    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
      className="border rounded-xl p-5" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-raised)" }}>
      <div className="flex items-center justify-between mb-4">
        <span className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text)" }}>
          {icon} {title}
        </span>
        {onRemove && (
          <button type="button" onClick={onRemove} className="p-1.5 rounded-lg transition-colors" style={{ color: "var(--text-3)" }}>
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">{children}</div>
    </motion.div>
  );
}

export function RecruitmentWizard({ job, onSubmitSuccess, onBack, initialData }: RecruitmentWizardProps) {
  const labelCls = "label-xs";
  const [currentStep, setCurrentStep] = React.useState(0);

  /* ── Form state ── */
  const [biodata, setBiodata] = React.useState({
    name: "", email: "", phone: "", location: "", summary: "",
  });
  const [pendidikanList, setPendidikanList] = React.useState<PendidikanEntry[]>([
    { id: newId(), institution: "", degree: "", field_of_study: "", period: "", details: "" },
  ]);
  const [experienceList, setExperienceList] = React.useState<ExperienceEntry[]>([
    { id: newId(), title: "", company: "", period: "", location: "", details: "" },
  ]);
  const [volunteeringList, setVolunteeringList] = React.useState<VolunteeringEntry[]>([]);
  const [projectList, setProjectList] = React.useState<ProjectEntry[]>([]);
  const [keahlian, setKeahlian] = React.useState({
    hard_skills: "", soft_skills: "", tools: "",
  });
  const [languageList, setLanguageList] = React.useState<LanguageEntry[]>([]);
  const [certificationList, setCertificationList] = React.useState<CertificationEntry[]>([]);
  const [awardList, setAwardList] = React.useState<AwardEntry[]>([]);
  const [sosmed, setSosmed] = React.useState({ linkedin: "", github: "", portfolio: "" });

  /* ── Populate from initialData ── */
  React.useEffect(() => {
    if (!initialData) return;
    const d = initialData;

    setBiodata({
      name: d.profile.full_name ?? "",
      email: d.profile.email ?? "",
      phone: d.profile.phone ?? "",
      location: d.profile.location ?? "",
      summary: d.profile.summary ?? "",
    });

    if (d.education?.length) {
      setPendidikanList(d.education.map(e => ({
        id: newId(),
        institution: e.institution ?? "",
        degree: e.degree ?? "",
        field_of_study: e.field_of_study ?? "",
        period: e.period ?? "",
        details: joinDetails(e.details ?? []),
      })));
    }

    if (d.experience?.length) {
      setExperienceList(d.experience.map(e => ({
        id: newId(),
        title: e.title ?? "",
        company: e.company ?? "",
        period: e.period ?? "",
        location: e.location ?? "",
        details: joinDetails(e.details ?? []),
      })));
    }

    if (d.volunteering?.length) {
      setVolunteeringList(d.volunteering.map(v => ({
        id: newId(),
        organization: v.organization ?? "",
        role: v.role ?? "",
        period: v.period ?? "",
        location: v.location ?? "",
        details: joinDetails(v.details ?? []),
      })));
    }

    if (d.projects?.length) {
      setProjectList(d.projects.map(p => ({
        id: newId(),
        name: p.name ?? "",
        role: p.role ?? "",
        period: p.period ?? "",
        details: joinDetails(p.details ?? []),
      })));
    }

    const hardSkillsSrc = d.skills?.hard_skills ?? [];
    const toolsSrc = d.skills?.tools_and_technologies ?? [];
    setKeahlian({
      hard_skills: (hardSkillsSrc.length ? hardSkillsSrc : toolsSrc).join(", "),
      soft_skills: (d.skills?.soft_skills ?? []).join(", "),
      tools: hardSkillsSrc.length ? toolsSrc.join(", ") : "",
    });

    if (d.languages?.length) {
      setLanguageList(d.languages.map(l => ({
        id: newId(),
        language: l.language ?? "",
        proficiency: l.proficiency ?? "",
      })));
    }

    if (d.certifications?.length) {
      setCertificationList(d.certifications.map(c => ({
        id: newId(),
        name: c.name ?? "",
        issuer: c.issuer ?? "",
        period: c.period ?? "",
        credential_id: c.credential_id ?? "",
        details: joinDetails(c.details ?? []),
      })));
    }

    if (d.awards_activities?.length) {
      setAwardList(d.awards_activities.map(a => ({
        id: newId(),
        title: a.title ?? "",
        organization: a.organization ?? "",
        period: a.period ?? "",
        details: joinDetails(a.details ?? []),
      })));
    }

    setSosmed({
      linkedin: d.profile.linkedin ?? "",
      github: d.profile.github ?? "",
      portfolio: d.profile.portfolio ?? "",
    });
  }, [initialData]);

  /* ── List CRUD helpers ── */
  function mkUpdater<T extends { id: number }>(
    setter: React.Dispatch<React.SetStateAction<T[]>>
  ) {
    return {
      update: (id: number, field: keyof T, value: string) =>
        setter(list => list.map(x => x.id === id ? { ...x, [field]: value } : x)),
      remove: (id: number) =>
        setter(list => list.filter(x => x.id !== id)),
    };
  }

  const edu = mkUpdater(setPendidikanList);
  const exp = mkUpdater(setExperienceList);
  const vol = mkUpdater(setVolunteeringList);
  const proj = mkUpdater(setProjectList);
  const lang = mkUpdater(setLanguageList);
  const cert = mkUpdater(setCertificationList);
  const awd = mkUpdater(setAwardList);

  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  /* ── Validation ── */
  const isStepValid = () => {
    switch (currentStep) {
      case 0: return !!(biodata.name && biodata.email && biodata.phone);
      case 1: return pendidikanList.length === 0 || pendidikanList.every(p => p.institution && p.degree);
      case 2: return experienceList.length === 0 || experienceList.every(e => e.title && e.company);
      case 3: return true;
      case 4: return (
        !!(keahlian.hard_skills || keahlian.soft_skills || keahlian.tools) &&
        languageList.every(l => l.language && l.proficiency)
      );
      case 5: return (
        certificationList.every(c => c.name && c.issuer) &&
        awardList.every(a => a.title && a.organization)
      );
      case 6: return true;
      default: return true;
    }
  };

  const handleNext = async () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(p => p + 1);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const payload = {
        job_slug: job.slug,
        profile: {
          full_name: biodata.name,
          email: biodata.email,
          phone: biodata.phone,
          location: biodata.location,
          summary: biodata.summary,
          linkedin: sosmed.linkedin,
          github: sosmed.github,
          portfolio: sosmed.portfolio,
        },
        education: pendidikanList.map(({ institution, degree, field_of_study, period, details }) => ({
          institution, degree, field_of_study, period, details: splitDetails(details),
        })),
        experience: experienceList.map(({ title, company, period, location, details }) => ({
          title, company, period, location, details: splitDetails(details),
        })),
        volunteering: volunteeringList.map(({ organization, role, period, location, details }) => ({
          organization, role, period, location, details: splitDetails(details),
        })),
        projects: projectList.map(({ name, role, period, details }) => ({
          name, role, period, details: splitDetails(details),
        })),
        skills: {
          hard_skills: splitField(keahlian.hard_skills),
          soft_skills: splitField(keahlian.soft_skills),
          tools_and_technologies: splitField(keahlian.tools),
        },
        languages: languageList.map(({ language, proficiency }) => ({ language, proficiency })),
        certifications: certificationList.map(({ name, issuer, period, credential_id, details }) => ({
          name, issuer, period, credential_id, details: splitDetails(details),
        })),
        awards_activities: awardList.map(({ title, organization, period, details }) => ({
          title, organization, period, details: splitDetails(details),
        })),
      };
      const res = await fetch(SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      onSubmitSuccess();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Gagal mengirim lamaran. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-medium mb-3 transition-colors"
          style={{ color: "var(--text-3)" }}
        >
          <ChevronLeft className="w-4 h-4" />
          {initialData ? "Kembali ke pilihan jalur" : "Kembali ke pilihan jalur"}
        </button>
        <h1 className="font-serif text-2xl md:text-3xl font-bold mb-1" style={{ color: "var(--text)" }}>
          Lamar: {job.name}
        </h1>
        <p className="text-sm font-medium" style={{ color: "var(--gold)" }}>{COMPANY}</p>
        {initialData && (
          <span
            className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium px-3 py-1 rounded-full"
            style={{ backgroundColor: "rgba(184,128,16,0.1)", color: "var(--gold)" }}
          >
            <Check className="w-3 h-3" /> Form diisi dari CV Anda, periksa dan lengkapi jika perlu
          </span>
        )}
      </div>

      <div className="grid md:grid-cols-[220px_1fr] gap-8 items-start">
        {/* ── Vertical Stepper ── */}
        <div className="hidden md:block">
          <div className="sticky top-24">
            <div className="relative pl-7">
              <div className="absolute left-3 top-3 w-px" style={{ bottom: "12px", backgroundColor: "var(--border)" }}>
                <div
                  className="w-full transition-all duration-500"
                  style={{ height: `${(currentStep / (STEPS.length - 1)) * 100}%`, backgroundColor: "var(--gold)" }}
                />
              </div>
              {STEPS.map((step, i) => (
                <div key={step} className="relative mb-7 flex items-center">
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
                  <div className="pl-4">
                    <p className="text-sm font-medium"
                      style={{ color: i === currentStep ? "var(--text)" : i < currentStep ? "var(--text-2)" : "var(--text-3)" }}>
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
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
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%`, backgroundColor: "var(--gold)" }} />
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
                    <SectionHeader label="Informasi Biodata" />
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
                        <label className={labelCls}>Lokasi / Domisili</label>
                        <input type="text" className="field" placeholder="-" value={biodata.location}
                          onChange={e => setBiodata({ ...biodata, location: e.target.value })} />
                      </div>
                      <div className="md:col-span-2">
                        <label className={labelCls}>Ringkasan Profil</label>
                        <textarea className="field" rows={3}
                          placeholder="Deskripsi singkat tentang diri Anda..."
                          value={biodata.summary}
                          onChange={e => setBiodata({ ...biodata, summary: e.target.value })} />
                      </div>
                    </div>
                  </div>
                )}

                {/* ─── Step 1: Pendidikan ─── */}
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <SectionHeader label="Riwayat Pendidikan" count="Bisa lebih dari satu" />
                    <div className="gold-line w-10" />
                    {pendidikanList.map((p, i) => (
                      <EntryCard key={p.id}
                        title={`Pendidikan ${i + 1}`}
                        icon={<GraduationCap className="w-4 h-4" style={{ color: "var(--gold)" }} />}
                        onRemove={pendidikanList.length > 1 ? () => edu.remove(p.id) : undefined}
                      >
                        <div className="md:col-span-2">
                          <label className={labelCls}>Institusi / Universitas *</label>
                          <input type="text" className="field" value={p.institution}
                            onChange={e => edu.update(p.id, "institution", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Jenjang / Gelar *</label>
                          <input type="text" className="field" placeholder="S1, S2, D3, SMA/SMK..." value={p.degree}
                            onChange={e => edu.update(p.id, "degree", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Jurusan / Program Studi</label>
                          <input type="text" className="field" value={p.field_of_study}
                            onChange={e => edu.update(p.id, "field_of_study", e.target.value)} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={labelCls}>Periode (contoh: 2018 – 2022)</label>
                          <input type="text" className="field" placeholder="2018 – 2022" value={p.period}
                            onChange={e => edu.update(p.id, "period", e.target.value)} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={labelCls}>Detail / Pencapaian</label>
                          <textarea className="field" rows={2} placeholder="IPK, penghargaan, kegiatan relevan..."
                            value={p.details}
                            onChange={e => edu.update(p.id, "details", e.target.value)} />
                        </div>
                      </EntryCard>
                    ))}
                    <AddButton onClick={() => setPendidikanList(l => [...l, { id: newId(), institution: "", degree: "", field_of_study: "", period: "", details: "" }])} label="Tambah Riwayat Pendidikan" />
                  </div>
                )}

                {/* ─── Step 2: Pengalaman Kerja ─── */}
                {currentStep === 2 && (
                  <div className="space-y-5">
                    <SectionHeader label="Riwayat Pengalaman" count="Paling baru dahulu" />
                    <div className="gold-line w-10" />
                    {experienceList.map((e, i) => (
                      <EntryCard key={e.id}
                        title={`Pengalaman ${i + 1}`}
                        icon={<Briefcase className="w-4 h-4" style={{ color: "var(--gold)" }} />}
                        onRemove={experienceList.length > 1 ? () => exp.remove(e.id) : undefined}
                      >
                        <div>
                          <label className={labelCls}>Posisi / Jabatan *</label>
                          <input type="text" className="field" value={e.title}
                            onChange={ev => exp.update(e.id, "title", ev.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Nama Perusahaan *</label>
                          <input type="text" className="field" value={e.company}
                            onChange={ev => exp.update(e.id, "company", ev.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Periode</label>
                          <input type="text" className="field" placeholder="Jan 2022 – Des 2023" value={e.period}
                            onChange={ev => exp.update(e.id, "period", ev.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Lokasi</label>
                          <input type="text" className="field" placeholder="-" value={e.location}
                            onChange={ev => exp.update(e.id, "location", ev.target.value)} />
                        </div>
                        <div className="md:col-span-2">
                          <label className={labelCls}>Deskripsi & Pencapaian</label>
                          <textarea className="field" rows={3} placeholder="Tanggung jawab dan pencapaian utama..."
                            value={e.details}
                            onChange={ev => exp.update(e.id, "details", ev.target.value)} />
                        </div>
                      </EntryCard>
                    ))}
                    <AddButton onClick={() => setExperienceList(l => [...l, { id: newId(), title: "", company: "", period: "", location: "", details: "" }])} label="Tambah Pengalaman Kerja" />
                  </div>
                )}

                {/* ─── Step 3: Aktivitas & Proyek ─── */}
                {currentStep === 3 && (
                  <div className="space-y-8">
                    {/* Volunteering */}
                    <div className="space-y-4">
                      <SectionHeader label="Kegiatan Sukarela / Organisasi" />
                      <div className="gold-line w-10" />
                      {volunteeringList.map((v, i) => (
                        <EntryCard key={v.id}
                          title={`Kegiatan ${i + 1}`}
                          icon={<HeartHandshake className="w-4 h-4" style={{ color: "var(--gold)" }} />}
                          onRemove={() => vol.remove(v.id)}
                        >
                          <div>
                            <label className={labelCls}>Nama Organisasi</label>
                            <input type="text" className="field" value={v.organization}
                              onChange={e => vol.update(v.id, "organization", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Peran / Jabatan</label>
                            <input type="text" className="field" value={v.role}
                              onChange={e => vol.update(v.id, "role", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Periode</label>
                            <input type="text" className="field" value={v.period}
                              onChange={e => vol.update(v.id, "period", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Lokasi</label>
                            <input type="text" className="field" value={v.location}
                              onChange={e => vol.update(v.id, "location", e.target.value)} />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelCls}>Detail</label>
                            <textarea className="field" rows={2} value={v.details}
                              onChange={e => vol.update(v.id, "details", e.target.value)} />
                          </div>
                        </EntryCard>
                      ))}
                      <AddButton onClick={() => setVolunteeringList(l => [...l, { id: newId(), organization: "", role: "", period: "", location: "", details: "" }])} label="Tambah Kegiatan / Organisasi" />
                    </div>

                    {/* Projects */}
                    <div className="space-y-4">
                      <SectionHeader label="Proyek" />
                      <div className="gold-line w-10" />
                      {projectList.map((p, i) => (
                        <EntryCard key={p.id}
                          title={`Proyek ${i + 1}`}
                          icon={<FolderGit2 className="w-4 h-4" style={{ color: "var(--gold)" }} />}
                          onRemove={() => proj.remove(p.id)}
                        >
                          <div>
                            <label className={labelCls}>Nama Proyek</label>
                            <input type="text" className="field" value={p.name}
                              onChange={e => proj.update(p.id, "name", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Peran</label>
                            <input type="text" className="field" value={p.role}
                              onChange={e => proj.update(p.id, "role", e.target.value)} />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelCls}>Periode</label>
                            <input type="text" className="field" value={p.period}
                              onChange={e => proj.update(p.id, "period", e.target.value)} />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelCls}>Deskripsi</label>
                            <textarea className="field" rows={2} value={p.details}
                              onChange={e => proj.update(p.id, "details", e.target.value)} />
                          </div>
                        </EntryCard>
                      ))}
                      <AddButton onClick={() => setProjectList(l => [...l, { id: newId(), name: "", role: "", period: "", details: "" }])} label="Tambah Proyek" />
                    </div>
                  </div>
                )}

                {/* ─── Step 4: Keahlian & Bahasa ─── */}
                {currentStep === 4 && (
                  <div className="space-y-8">
                    <div className="space-y-6">
                      <SectionHeader label="Keahlian" />
                      <div className="gold-line w-10" />
                      <div>
                        <label className={labelCls}>Hard Skills (pisahkan koma) *</label>
                        <textarea className="field" rows={2}
                          placeholder="Contoh: Memasak, Food Plating, Manajemen Dapur"
                          value={keahlian.hard_skills}
                          onChange={e => setKeahlian({ ...keahlian, hard_skills: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Soft Skills (pisahkan koma)</label>
                        <textarea className="field" rows={2}
                          placeholder="Contoh: Leadership, Komunikasi, Kerja Tim"
                          value={keahlian.soft_skills}
                          onChange={e => setKeahlian({ ...keahlian, soft_skills: e.target.value })} />
                      </div>
                      <div>
                        <label className={labelCls}>Tools & Teknologi (pisahkan koma)</label>
                        <textarea className="field" rows={2}
                          placeholder="Contoh: Microsoft Excel, POS System, HACCP"
                          value={keahlian.tools}
                          onChange={e => setKeahlian({ ...keahlian, tools: e.target.value })} />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <SectionHeader label="Bahasa" />
                      <div className="gold-line w-10" />
                      {languageList.map((l, i) => (
                        <EntryCard key={l.id}
                          title={`Bahasa ${i + 1}`}
                          icon={<Globe className="w-4 h-4" style={{ color: "var(--gold)" }} />}
                          onRemove={() => lang.remove(l.id)}
                        >
                          <div>
                            <label className={labelCls}>Bahasa</label>
                            <input type="text" className="field" placeholder="Indonesia" value={l.language}
                              onChange={e => lang.update(l.id, "language", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Kemahiran</label>
                            <select className="field" value={l.proficiency}
                              onChange={e => lang.update(l.id, "proficiency", e.target.value)}>
                              <option value="">Pilih Kemahiran</option>
                              {["Native", "Profesional", "Menengah", "Dasar"].map(p => <option key={p}>{p}</option>)}
                            </select>
                          </div>
                        </EntryCard>
                      ))}
                      <AddButton onClick={() => setLanguageList(l => [...l, { id: newId(), language: "", proficiency: "" }])} label="Tambah Bahasa" />
                    </div>
                  </div>
                )}

                {/* ─── Step 5: Sertifikasi & Penghargaan ─── */}
                {currentStep === 5 && (
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <SectionHeader label="Sertifikasi" />
                      <div className="gold-line w-10" />
                      {certificationList.map((c, i) => (
                        <EntryCard key={c.id}
                          title={`Sertifikasi ${i + 1}`}
                          icon={<Award className="w-4 h-4" style={{ color: "var(--gold)" }} />}
                          onRemove={() => cert.remove(c.id)}
                        >
                          <div>
                            <label className={labelCls}>Nama Sertifikasi *</label>
                            <input type="text" className="field" value={c.name}
                              onChange={e => cert.update(c.id, "name", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Penerbit *</label>
                            <input type="text" className="field" value={c.issuer}
                              onChange={e => cert.update(c.id, "issuer", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Periode</label>
                            <input type="text" className="field" value={c.period}
                              onChange={e => cert.update(c.id, "period", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Credential ID</label>
                            <input type="text" className="field" value={c.credential_id}
                              onChange={e => cert.update(c.id, "credential_id", e.target.value)} />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelCls}>Detail</label>
                            <textarea className="field" rows={2} value={c.details}
                              onChange={e => cert.update(c.id, "details", e.target.value)} />
                          </div>
                        </EntryCard>
                      ))}
                      <AddButton onClick={() => setCertificationList(l => [...l, { id: newId(), name: "", issuer: "", period: "", credential_id: "", details: "" }])} label="Tambah Sertifikasi" />
                    </div>

                    <div className="space-y-4">
                      <SectionHeader label="Penghargaan & Aktivitas" />
                      <div className="gold-line w-10" />
                      {awardList.map((a, i) => (
                        <EntryCard key={a.id}
                          title={`Penghargaan ${i + 1}`}
                          icon={<Award className="w-4 h-4" style={{ color: "var(--gold)" }} />}
                          onRemove={() => awd.remove(a.id)}
                        >
                          <div>
                            <label className={labelCls}>Judul *</label>
                            <input type="text" className="field" value={a.title}
                              onChange={e => awd.update(a.id, "title", e.target.value)} />
                          </div>
                          <div>
                            <label className={labelCls}>Organisasi / Penyelenggara *</label>
                            <input type="text" className="field" value={a.organization}
                              onChange={e => awd.update(a.id, "organization", e.target.value)} />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelCls}>Periode</label>
                            <input type="text" className="field" value={a.period}
                              onChange={e => awd.update(a.id, "period", e.target.value)} />
                          </div>
                          <div className="md:col-span-2">
                            <label className={labelCls}>Detail</label>
                            <textarea className="field" rows={2} value={a.details}
                              onChange={e => awd.update(a.id, "details", e.target.value)} />
                          </div>
                        </EntryCard>
                      ))}
                      <AddButton onClick={() => setAwardList(l => [...l, { id: newId(), title: "", organization: "", period: "", details: "" }])} label="Tambah Penghargaan" />
                    </div>
                  </div>
                )}

                {/* ─── Step 6: Profil & Link ─── */}
                {currentStep === 6 && (
                  <div className="space-y-6">
                    <SectionHeader label="Profil & Tautan" />
                    <div className="gold-line w-10" />
                    <div>
                      <label className={labelCls}>URL LinkedIn</label>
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

                {/* ─── Step 7: Review ─── */}
                {currentStep === 7 && (
                  <div className="space-y-4">
                    <h2 className="font-serif text-xl font-bold" style={{ color: "var(--text)" }}>Review Data</h2>
                    <div className="gold-line w-10" />
                    <p className="text-sm" style={{ color: "var(--text-3)" }}>Periksa kembali semua data sebelum mengirim.</p>

                    <ReviewSection title="Biodata">
                      <ReviewRow label="Nama Lengkap" value={biodata.name} />
                      <ReviewRow label="Email" value={biodata.email} />
                      <ReviewRow label="Telepon" value={biodata.phone} />
                      <ReviewRow label="Lokasi" value={biodata.location} />
                      <ReviewRow label="Ringkasan" value={biodata.summary} />
                    </ReviewSection>

                    {pendidikanList.length > 0 && (
                      <ReviewSection title="Pendidikan">
                        {pendidikanList.map((p, i) => (
                          <div key={p.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                            <p className="text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>Pendidikan {i + 1}</p>
                            <ReviewRow label="Institusi" value={p.institution} />
                            <ReviewRow label="Jenjang" value={p.degree} />
                            <ReviewRow label="Jurusan" value={p.field_of_study} />
                            <ReviewRow label="Periode" value={p.period} />
                          </div>
                        ))}
                      </ReviewSection>
                    )}

                    {experienceList.length > 0 && (
                      <ReviewSection title="Pengalaman Kerja">
                        {experienceList.map((e, i) => (
                          <div key={e.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                            <p className="text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>Pengalaman {i + 1}</p>
                            <ReviewRow label="Posisi" value={e.title} />
                            <ReviewRow label="Perusahaan" value={e.company} />
                            <ReviewRow label="Periode" value={e.period} />
                            <ReviewRow label="Lokasi" value={e.location} />
                          </div>
                        ))}
                      </ReviewSection>
                    )}

                    {volunteeringList.length > 0 && (
                      <ReviewSection title="Kegiatan Sukarela / Organisasi">
                        {volunteeringList.map((v, i) => (
                          <div key={v.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                            <p className="text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>Kegiatan {i + 1}</p>
                            <ReviewRow label="Organisasi" value={v.organization} />
                            <ReviewRow label="Peran" value={v.role} />
                            <ReviewRow label="Periode" value={v.period} />
                          </div>
                        ))}
                      </ReviewSection>
                    )}

                    {projectList.length > 0 && (
                      <ReviewSection title="Proyek">
                        {projectList.map((p, i) => (
                          <div key={p.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                            <p className="text-xs font-bold mb-1" style={{ color: "var(--text-2)" }}>Proyek {i + 1}</p>
                            <ReviewRow label="Nama" value={p.name} />
                            <ReviewRow label="Peran" value={p.role} />
                            <ReviewRow label="Periode" value={p.period} />
                          </div>
                        ))}
                      </ReviewSection>
                    )}

                    <ReviewSection title="Keahlian & Bahasa">
                      <ReviewRow label="Hard Skills" value={keahlian.hard_skills} />
                      <ReviewRow label="Soft Skills" value={keahlian.soft_skills} />
                      <ReviewRow label="Tools & Teknologi" value={keahlian.tools} />
                      {languageList.map((l, i) => (
                        <ReviewRow key={l.id} label={`Bahasa ${i + 1}`} value={`${l.language} - ${l.proficiency}`} />
                      ))}
                    </ReviewSection>

                    {certificationList.length > 0 && (
                      <ReviewSection title="Sertifikasi">
                        {certificationList.map((c, i) => (
                          <div key={c.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                            <ReviewRow label="Nama" value={c.name} />
                            <ReviewRow label="Penerbit" value={c.issuer} />
                            <ReviewRow label="Periode" value={c.period} />
                          </div>
                        ))}
                      </ReviewSection>
                    )}

                    {awardList.length > 0 && (
                      <ReviewSection title="Penghargaan & Aktivitas">
                        {awardList.map((a, i) => (
                          <div key={a.id} className={i > 0 ? "pt-3 mt-3 border-t" : ""} style={{ borderColor: "var(--border)" }}>
                            <ReviewRow label="Judul" value={a.title} />
                            <ReviewRow label="Organisasi" value={a.organization} />
                            <ReviewRow label="Periode" value={a.period} />
                          </div>
                        ))}
                      </ReviewSection>
                    )}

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

            {/* Submit error */}
            {submitError && (
              <div
                className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl border text-sm"
                style={{ borderColor: "#f5c6cb", backgroundColor: "#f8d7da", color: "#721c24" }}
              >
                {submitError}
              </div>
            )}

            {/* Navigation */}
            <div className="mt-4 pt-5 flex justify-between items-center border-t" style={{ borderColor: "var(--border)" }}>
              <button
                onClick={() => currentStep > 0 && setCurrentStep(p => p - 1)}
                disabled={currentStep === 0 || submitting}
                className="flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: currentStep === 0 ? "var(--text-3)" : "var(--text-2)", cursor: currentStep === 0 ? "not-allowed" : "pointer" }}
              >
                <ChevronLeft className="w-4 h-4" /> Sebelumnya
              </button>
              <button
                onClick={handleNext}
                disabled={!isStepValid() || submitting}
                className="btn-gold text-sm"
              >
                {submitting ? "Mengirim..." : currentStep === STEPS.length - 1 ? "Kirim Lamaran" : "Selanjutnya"}
                {!submitting && currentStep < STEPS.length - 1 && <ChevronRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
