import Link from "next/link";
import { notFound } from "next/navigation";
import { getJobs, formatType, COMPANY } from "@/lib/jobs";
import { MapPin, CheckCircle2, ChevronLeft, ArrowRight, ChefHat } from "lucide-react";

const TYPE_COLORS: Record<string, string> = {
  fulltime: "#D4EDDA",
  parttime: "#FFF3CD",
  contract: "#F8D7DA",
  internship: "#E2D9F3",
  remote: "#CCE5FF",
};
const TYPE_TEXT: Record<string, string> = {
  fulltime: "#155724",
  parttime: "#856404",
  contract: "#721C24",
  internship: "#4A235A",
  remote: "#004085",
};

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((j) => ({ slug: j.slug }));
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const jobs = await getJobs();
  const job = jobs.find((j) => j.slug === slug);
  if (!job) notFound();

  const typeKey = job.type.toLowerCase();

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-sm" style={{ color: "var(--text-3)" }}>
        <Link href="/" className="hover:underline" style={{ color: "var(--text-2)" }}>Beranda</Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <Link href="/jobs" className="hover:underline" style={{ color: "var(--text-2)" }}>Lowongan</Link>
        <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
        <span>{job.name}</span>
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
                  {job.name}
                </h1>
                <p className="text-sm font-semibold" style={{ color: "var(--gold)" }}>{COMPANY}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ backgroundColor: TYPE_COLORS[typeKey] ?? "#E8E8E8", color: TYPE_TEXT[typeKey] ?? "#333" }}
              >
                {formatType(job.type)}
              </span>
              <span
                className="text-xs font-medium px-3 py-1 rounded-full border"
                style={{ borderColor: "var(--border)", color: "var(--text-2)" }}
              >
                {job.department}
              </span>
            </div>

            {/* Meta */}
            <div
              className="grid grid-cols-2 gap-4 pt-5 border-t text-sm"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <p className="label-xs mb-1">Lokasi</p>
                <span className="flex items-center gap-1.5" style={{ color: "var(--text-2)" }}>
                  <MapPin className="w-4 h-4" style={{ color: "var(--gold)" }} />Yogyakarta
                </span>
              </div>
              {job.salary && (
                <div>
                  <p className="label-xs mb-1">Gaji</p>
                  <span className="font-semibold" style={{ color: "var(--gold)" }}>{job.salary}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {job.skills.length > 0 && (
            <div className="card p-8 mb-6">
              <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
                Keahlian yang Dibutuhkan
              </h2>
              <div className="gold-line mb-5 w-12" />
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm font-medium px-4 py-1.5 rounded-full border"
                    style={{ borderColor: "var(--gold)", color: "var(--gold)", backgroundColor: "rgba(184,128,16,0.06)" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="card p-8 mb-6">
            <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
              Deskripsi Pekerjaan
            </h2>
            <div className="gold-line mb-5 w-12" />
            <ul className="space-y-2">
              {job.job_description.split("\n").filter(Boolean).map((line, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="card p-8 mb-6">
            <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
              Persyaratan Minimum
            </h2>
            <div className="gold-line mb-5 w-12" />
            <ul className="space-y-3">
              {job.minimum_requirements.map((req, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--gold)" }} />
                  {req}
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          {job.benefits && (
            <div className="card p-8">
              <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "var(--text)" }}>
                <span className="flex items-center gap-2">
                  {/* <Gift className="w-5 h-5" style={{ color: "var(--gold)" }} /> */}
                  Benefit & Fasilitas
                </span>
              </h2>
              <div className="gold-line mb-5 w-12" />
              <ul className="space-y-3">
                {job.benefits.split("\n").filter(Boolean).map((ben, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-2)" }}>
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "#198754" }} />
                    {ben}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ── Sidebar ── */}
        <div className="lg:sticky lg:top-24 flex flex-col gap-4">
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
            <Link href={`/jobs/${job.slug}/apply`} className="btn-gold w-full">
              Lamar Sekarang <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-center text-xs mt-3" style={{ color: "var(--text-3)" }}>
              Tidak ada biaya pendaftaran
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-serif text-base font-bold mb-4" style={{ color: "var(--text)" }}>
              Tentang Cita Rasa Mendunia
            </h3>
            <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--text-3)" }}>
              Perusahaan F&B Indonesia yang berdiri sejak 2014, dengan 12+ outlet dan 200+ karyawan aktif di Yogyakarta.
            </p>
            <p className="text-xs leading-relaxed mb-4" style={{ color: "var(--text-3)" }}>
              Kami berkomitmen menghadirkan cita rasa terbaik sekaligus menjadi tempat tumbuh bagi talenta kuliner Indonesia.
            </p>
            <Link
              href="/about"
              className="text-xs font-semibold flex items-center gap-1"
              style={{ color: "var(--gold)" }}
            >
              Pelajari lebih lanjut <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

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
