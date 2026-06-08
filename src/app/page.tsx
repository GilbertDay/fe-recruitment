import Link from "next/link";
import { JOBS } from "@/lib/jobs";
import { MapPin, Clock, ArrowRight, Heart, Award, Users, TrendingUp, ChevronRight } from "lucide-react";

const STATS = [
  { value: "12+", label: "Outlet" },
  { value: "500+", label: "Anggota Tim" },
  { value: "10", label: "Tahun Berdiri" },
  { value: "4", label: "Kota" },
];

const REASONS = [
  {
    icon: Heart,
    title: "Lingkungan Kerja yang Hangat",
    desc: "Kami bukan sekadar rekan kerja — kami keluarga. Budaya saling mendukung dan menghargai ada di setiap sudut dapur dan meja kami.",
  },
  {
    icon: Award,
    title: "Standar Kualitas Tinggi",
    desc: "Bergabung berarti Anda menjadi bagian dari tim yang berkomitmen pada cita rasa terbaik dan pelayanan yang tak terlupakan.",
  },
  {
    icon: TrendingUp,
    title: "Jenjang Karir yang Jelas",
    desc: "Dari kitchen staff hingga Head Chef, dari kasir hingga Manager — kami percaya pada pertumbuhan dari dalam.",
  },
  {
    icon: Users,
    title: "Tim yang Solid & Suportif",
    desc: "Lebih dari 500 anggota tim kami bekerja bahu-membahu setiap hari untuk menghadirkan pengalaman kuliner terbaik.",
  },
];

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

export default function HomePage() {
  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--bg)" }}>
        <div className="gold-line" />

        <div className="max-w-6xl mx-auto px-6 pt-24 pb-20">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <span
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-full border"
              style={{
                color: "var(--gold)",
                borderColor: "var(--gold)",
                backgroundColor: "rgba(184,128,16,0.06)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--gold)" }} />
              Portal Karir Resmi · Cita Rasa Mendunia
            </span>
          </div>

          {/* Heading */}
          <h1
            className="font-serif text-center mx-auto leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2.6rem, 7vw, 5.2rem)", maxWidth: "820px", color: "var(--text)" }}
          >
            Jadilah Bagian dari
            <br />
            Keluarga{" "}
            <em className="italic" style={{ color: "var(--gold)" }}>
              Cita Rasa
            </em>
            <br />
            Mendunia.
          </h1>

          <p
            className="text-center text-lg leading-relaxed mx-auto mb-10"
            style={{ color: "var(--text-2)", maxWidth: "520px" }}
          >
            Kami membuka pintu bagi mereka yang bersemangat, berdedikasi, dan mencintai dunia kuliner. Mari tumbuh bersama kami.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            <Link href="/jobs" className="btn-gold">
              Lihat Lowongan <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/about" className="btn-ghost-gold">
              Tentang Perusahaan
            </Link>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border"
            style={{ borderColor: "var(--border)" }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center py-6 px-4"
                style={{ backgroundColor: "var(--bg-card)" }}
              >
                <span className="font-serif text-3xl font-bold mb-1" style={{ color: "var(--text)" }}>
                  {s.value}
                </span>
                <span className="text-xs font-medium uppercase tracking-wide" style={{ color: "var(--text-3)" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPEN POSITIONS ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg-raised)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="label-xs mb-2">Kami Sedang Mencari</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold" style={{ color: "var(--text)" }}>
                Posisi Terbuka
              </h2>
            </div>
            <Link
              href="/jobs"
              className="hidden sm:flex items-center gap-1 text-sm font-semibold"
              style={{ color: "var(--gold)" }}
            >
              Semua Posisi <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            {JOBS.map((job) => (
              <Link key={job.id} href={`/jobs/${job.id}`} className="card-interactive p-6 group block">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                      <h3 className="font-serif text-lg font-semibold" style={{ color: "var(--text)" }}>
                        {job.title}
                      </h3>
                      <span
                        className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: TYPE_COLORS[job.type] ?? "#E8E8E8", color: TYPE_TEXT[job.type] ?? "#333" }}
                      >
                        {job.type}
                      </span>
                    </div>
                    <p className="text-sm line-clamp-1 mb-4" style={{ color: "var(--text-3)" }}>
                      {job.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-5 text-xs" style={{ color: "var(--text-3)" }}>
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{job.postedAt}</span>
                      <span className="font-semibold text-sm" style={{ color: "var(--gold)" }}>{job.salary}</span>
                    </div>
                  </div>
                  <ArrowRight className="hidden sm:block w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1" style={{ color: "var(--text-3)" }} />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 sm:hidden text-center">
            <Link href="/jobs" className="btn-ghost-gold text-sm">Lihat Semua Posisi</Link>
          </div>
        </div>
      </section>

      {/* ── MENGAPA BERGABUNG ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="label-xs mb-2">Kenapa Cita Rasa Mendunia?</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold" style={{ color: "var(--text)" }}>
              Lebih dari Sekadar{" "}
              <em className="italic" style={{ color: "var(--gold)" }}>Pekerjaan</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {REASONS.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="card p-6 flex gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(184,128,16,0.1)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "var(--gold)" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1.5 text-sm" style={{ color: "var(--text)" }}>{r.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>{r.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg-raised)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div
            className="rounded-2xl p-10 md:p-14 text-center border relative overflow-hidden"
            style={{ borderColor: "var(--gold)", backgroundColor: "var(--bg-card)" }}
          >
            <div className="gold-line absolute top-0 left-0 right-0" />
            <p className="label-xs mb-4">Siap Bergabung?</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--text)" }}>
              Passion Anda di Dunia Kuliner
              <br />
              <em className="italic" style={{ color: "var(--gold)" }}>Dimulai dari Sini.</em>
            </h2>
            <p className="text-base leading-relaxed mb-8 mx-auto" style={{ color: "var(--text-2)", maxWidth: "460px" }}>
              Daftarkan diri Anda dan mulai perjalanan karir bersama tim Cita Rasa Mendunia yang penuh semangat.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/jobs" className="btn-gold">
                Lamar Sekarang <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/about" className="btn-ghost-gold">Kenal Lebih Dekat</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
