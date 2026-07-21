"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Job } from "@/lib/jobs";
import { COMPANY } from "@/lib/jobs";
import { RecruitmentWizard } from "@/components/RecruitmentWizard";
import type { ParsedCv } from "@/types/cv";
import {
  CheckCircle2, ArrowRight, FileText, PencilLine,
  UploadCloud, Loader2, AlertCircle, ChevronLeft,
} from "lucide-react";

type Mode = "select" | "cv-upload" | "processing" | "ready" | "submitted";

const CV_PARSE_URL = "/api/cv/parse";

export function ApplyClient({ job }: { job: Job }) {
  const router = useRouter();
  const [mode, setMode] = React.useState<Mode>("select");
  const [cvFile, setCvFile] = React.useState<File | null>(null);
  const [parsedCv, setParsedCv] = React.useState<ParsedCv | undefined>(undefined);
  const [error, setError] = React.useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setCvFile(f);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!cvFile) return;
    setError(null);
    setMode("processing");
    try {
      const body = new FormData();
      body.append("file", cvFile);
      const res = await fetch(CV_PARSE_URL, { method: "POST", body });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const json = await res.json();
      const data: ParsedCv = json.cv_data ?? json;
      setParsedCv(data);
      setMode("ready");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menganalisis CV. Coba lagi.");
      setMode("cv-upload");
    }
  };

  /* ── Success ── */
  if (mode === "submitted") {
    return (
      <main className="max-w-xl mx-auto px-6 py-20 text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "rgba(25, 135, 84, 0.1)" }}
        >
          <CheckCircle2 className="w-10 h-10" style={{ color: "#198754" }} />
        </div>
        <h1 className="font-serif text-3xl font-bold mb-3" style={{ color: "var(--text)" }}>
          Lamaran Terkirim!
        </h1>
        <p className="text-base mb-2 leading-relaxed" style={{ color: "var(--text-2)" }}>
          Terima kasih telah melamar posisi{" "}
          <span className="font-semibold" style={{ color: "var(--text)" }}>{job.name}</span>{" "}
          di{" "}
          <span className="font-semibold" style={{ color: "var(--gold)" }}>{COMPANY}</span>.
        </p>
        <p className="text-sm mb-10" style={{ color: "var(--text-3)" }}>
          Tim kami akan meninjau profil Anda dan menghubungi dalam 3–5 hari kerja.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/jobs" className="btn-gold">
            Lihat Lowongan Lain <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/" className="btn-ghost-gold">Kembali ke Beranda</Link>
        </div>
      </main>
    );
  }

  /* ── Wizard ── */
  if (mode === "ready") {
    return (
      <main className="max-w-6xl mx-auto px-6 py-10">
        <RecruitmentWizard
          job={job}
          initialData={parsedCv}
          onSubmitSuccess={() => setMode("submitted")}
          onBack={() => setMode("select")}
        />
      </main>
    );
  }

  /* ── Processing ── */
  if (mode === "processing") {
    return (
      <main className="max-w-md mx-auto px-6 py-24 flex flex-col items-center text-center gap-5">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "rgba(184,128,16,0.1)" }}
        >
          <Loader2 className="w-10 h-10 animate-spin" style={{ color: "var(--gold)" }} />
        </div>
        <div>
          <p className="font-serif text-xl font-bold mb-1" style={{ color: "var(--text)" }}>
            Menganalisis CV Anda...
          </p>
          <p className="text-sm" style={{ color: "var(--text-3)" }}>
            Proses ini biasanya memakan waktu 5–15 detik.
          </p>
        </div>
      </main>
    );
  }

  /* ── CV Upload ── */
  if (mode === "cv-upload") {
    return (
      <main className="max-w-lg mx-auto px-6 py-10">
        <button
          onClick={() => { setMode("select"); setError(null); setCvFile(null); }}
          className="flex items-center gap-1.5 text-sm font-medium mb-6 transition-colors"
          style={{ color: "var(--text-3)" }}
        >
          <ChevronLeft className="w-4 h-4" /> Pilih jalur lain
        </button>

        <h2 className="font-serif text-2xl font-bold mb-1" style={{ color: "var(--text)" }}>
          Upload CV
        </h2>
        <p className="text-sm mb-8" style={{ color: "var(--text-3)" }}>
          CV Anda akan dianalisis otomatis dan mengisi form lamaran.
        </p>

        {error && (
          <div
            className="flex items-start gap-2.5 p-3.5 rounded-xl border text-sm mb-5"
            style={{ borderColor: "#f5c6cb", backgroundColor: "#f8d7da", color: "#721c24" }}
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        <label
          className="flex flex-col items-center justify-center gap-3 p-10 rounded-2xl border-2 border-dashed cursor-pointer transition-colors"
          style={{
            borderColor: cvFile ? "var(--gold)" : "var(--border)",
            backgroundColor: cvFile ? "rgba(184,128,16,0.04)" : "var(--bg-raised)",
          }}
        >
          <UploadCloud className="w-10 h-10" style={{ color: cvFile ? "var(--gold)" : "var(--text-3)" }} />
          {cvFile ? (
            <span className="text-sm font-semibold text-center" style={{ color: "var(--gold)" }}>
              {cvFile.name}
            </span>
          ) : (
            <>
              <p className="text-sm text-center" style={{ color: "var(--text-2)" }}>
                Drag & drop atau <span style={{ color: "var(--gold)" }}>klik untuk pilih file</span>
              </p>
              <p className="text-xs" style={{ color: "var(--text-3)" }}>PDF saja · maks 5MB</p>
            </>
          )}
          <input
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>

        <button
          onClick={handleAnalyze}
          disabled={!cvFile}
          className="btn-gold w-full mt-6"
        >
          Analisis CV <ArrowRight className="w-4 h-4" />
        </button>
      </main>
    );
  }

  /* ── Select (default) ── */
  return (
    <main className="max-w-2xl mx-auto px-6 py-14">
      <button
        onClick={() => router.push(`/jobs/${job.slug}`)}
        className="flex items-center gap-1.5 text-sm font-medium mb-8 transition-colors"
        style={{ color: "var(--text-3)" }}
      >
        <ChevronLeft className="w-4 h-4" /> Kembali ke detail lowongan
      </button>

      <div className="text-center mb-10">
        <h1 className="font-serif text-2xl md:text-3xl font-bold mb-2" style={{ color: "var(--text)" }}>
          Lamar: {job.name}
        </h1>
        <p className="text-sm font-medium" style={{ color: "var(--gold)" }}>{COMPANY}</p>
        <p className="text-sm mt-3" style={{ color: "var(--text-3)" }}>
          Pilih cara Anda mengisi lamaran
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Path 1: Upload CV */}
        <button
          onClick={() => setMode("cv-upload")}
          className="card-interactive p-8 text-left flex flex-col items-start gap-4 transition-all"
        >
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: "rgba(184,128,16,0.1)" }}
          >
            <FileText className="w-6 h-6" style={{ color: "var(--gold)" }} />
          </div>
          <div>
            <p className="font-serif text-lg font-bold mb-1" style={{ color: "var(--text)" }}>
              Upload CV
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
              Upload CV Anda dan form akan terisi otomatis. Anda tetap bisa memeriksa dan mengedit sebelum kirim.
            </p>
          </div>
          <span className="btn-gold text-sm mt-auto pointer-events-none">
            Pilih Jalur Ini <ArrowRight className="w-4 h-4" />
          </span>
        </button>

        {/* Path 2: Manual */}
        <button
          onClick={() => { setParsedCv(undefined); setMode("ready"); }}
          className="card-interactive p-8 text-left flex flex-col items-start gap-4 transition-all"
        >
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: "var(--bg-raised)" }}
          >
            <PencilLine className="w-6 h-6" style={{ color: "var(--text-2)" }} />
          </div>
          <div>
            <p className="font-serif text-lg font-bold mb-1" style={{ color: "var(--text)" }}>
              Isi Manual
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
              Isi form lamaran langkah demi langkah secara manual sesuai data Anda.
            </p>
          </div>
          <span className="btn-ghost-gold text-sm mt-auto pointer-events-none">
            Pilih Jalur Ini <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>
    </main>
  );
}
