import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobById, JOBS, COMPANY } from "@/lib/jobs";
import { MapPin, Clock, CheckCircle2, ChevronLeft, ArrowRight, Gift, ChefHat } from "lucide-react";

const TYPE_COLORS: Record<string, string> = {
  "Full-time": "#D4EDDA",
  Remote: "#CCE5FF",
  "Part-time": "#FFF3CD",
  Contract: "#F8D7DA",
};
const TYPE_TEXT: Record<string, string> = {
  "Full-time": "#155724",
  Remote: "#004085",
  "Part-time": "#856404",
  Contract: "#721C24",
};

export function generateStaticParams() {
  return JOBS.map((j) => ({ id: j.id }));
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) notFound();

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-sm" style={{ color: "var(--text-3)" }}>
        <Link href="/" className="hover:underline" style={{ color: "var(--text-2)" }}>Beranda</Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <Link href="/jobs" className="hover:underline" style={{ color: "var(--text-2)" }}>Lowongan</Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <span>{job.title}</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
        {/* ── Main content ── */}
        <div>
          {/* Job header */}
          <div className="card p-8 mb-6">
            <div className="flex items-start gap-4 mb-6">
              <div
                className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center border"
                style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
              >
                <ChefHat className="w-6 h-6" style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <h1 className="font-serif text-2xl md:text-3xl font-bold mb-0.5" style={{ color: "var(--text)" }}>
                  {job.title}
                </h1>
                <p className="text-sm font-semibold" style={{ color: "var(--gold)" }}>{COMPANY}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ backgroundColor: TYPE_COLORS[job.type] ?? "#E8E8E8", color: TYPE_TEXT[job.type] ?? "#333" }}
              >
                {job.type}
              </span>
              <span
                className="text-xs font-medium px-3 py-1 rounded-full border"
                style={{ borderColor: "var(--border)", color: "var(--text-2)" }}
              >
                {job.category}
              </span>
              <span
                className="text-xs font-medium px-3 py-1 rounded-full border"
                style={{ borderColor: "var(--border)", color: "var(--text-2)" }}
              >
                {job.experience}
              </span>
            </div>

            {/* Meta */}
            <div
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t text-sm"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <p className="label-xs mb-1">Lokasi</p>
                <span className="flex items-center gap-1.5" style={{ color: "var(--text-2)" }}>
                  <MapPin className="w-4 h-4" style={{ color: "var(--gold)" }} />{job.location}
                </span>
              </div>
              <div>
                <p className="label-xs mb-1">Gaji</p>
                <span className="font-semibold" style={{ color: "var(--gold)" }}>{job.salary}</span>
              </div>
              <div>
                <p className="label-xs mb-1">Diposting</p>
                <span className="flex items-center gap-1.5" style={{ color: "var(--text-2)" }}>
                  <Clock className="w-4 h-4" />{job.postedAt}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="card p-8 mb-6">
            <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
              Tentang Posisi Ini
            </h2>
            <div className="gold-line mb-5 w-12" />
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
              {job.fullDescription}
            </p>
          </div>

          {/* Requirements */}
          <div className="card p-8 mb-6">
            <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
              Kualifikasi yang Kami Cari
            </h2>
            <div className="gold-line mb-5 w-12" />
            <ul className="space-y-3">
              {job.requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="card p-8">
            <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
              <span className="flex items-center gap-2">
                <Gift className="w-5 h-5" style={{ color: "var(--gold)" }} />
                Benefit & Fasilitas
              </span>
            </h2>
            <div className="gold-line mb-5 w-12" />
            <ul className="space-y-3">
              {job.benefits.map((ben, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#198754" }} />
                  {ben}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Sidebar ── */}
        <div className="lg:sticky lg:top-24 flex flex-col gap-4">
          {/* Apply CTA */}
          <div
            className="card p-6 relative overflow-hidden"
            style={{ borderColor: "var(--gold)" }}
          >
            <div className="gold-line absolute top-0 left-0 right-0" />
            <h3 className="font-serif text-lg font-bold mb-2" style={{ color: "var(--text)" }}>
              Tertarik bergabung?
            </h3>
            <p className="text-xs mb-5 leading-relaxed" style={{ color: "var(--text-3)" }}>
              Kirim lamaran Anda sekarang. Proses seleksi kami cepat dan transparan.
            </p>
            <Link href={`/jobs/${job.id}/apply`} className="btn-gold w-full">
              Lamar Sekarang <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-center text-xs mt-3" style={{ color: "var(--text-3)" }}>
              Tidak ada biaya pendaftaran
            </p>
          </div>

          {/* Company info */}
          <div className="card p-6">
            <h3 className="font-serif text-base font-bold mb-4" style={{ color: "var(--text)" }}>
              Tentang Cita Rasa Mendunia
            </h3>
            <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-3)" }}>
              Perusahaan F&B Indonesia yang telah berdiri selama 10 tahun dengan 12+ outlet di 4 kota besar.
            </p>
            <Link
              href="/about"
              className="text-xs font-semibold flex items-center gap-1"
              style={{ color: "var(--gold)" }}
            >
              Pelajari lebih lanjut <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Back */}
          <Link
            href="/jobs"
            className="flex items-center gap-2 text-sm font-medium justify-center py-2"
            style={{ color: "var(--text-3)" }}
          >
            <ChevronLeft className="w-4 h-4" /> Kembali ke semua posisi
          </Link>
        </div>
      </div>
    </main>
  );
}
