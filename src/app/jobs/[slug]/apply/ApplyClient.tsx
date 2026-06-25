"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Job } from "@/lib/jobs";
import { COMPANY } from "@/lib/jobs";
import { RecruitmentWizard } from "@/components/RecruitmentWizard";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function ApplyClient({ job }: { job: Job }) {
  const router = useRouter();
  const [submitted, setSubmitted] = React.useState(false);

  if (submitted) {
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

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <RecruitmentWizard
        job={job}
        onSubmitSuccess={() => setSubmitted(true)}
        onBack={() => router.push(`/jobs/${job.slug}`)}
      />
    </main>
  );
}
