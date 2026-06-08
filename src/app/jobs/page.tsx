import Link from "next/link";
import { JOBS } from "@/lib/jobs";
import { MapPin, Clock, ArrowRight, ChefHat } from "lucide-react";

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

export default function JobsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {/* Page header */}
      <div className="mb-10">
        <p className="label-xs mb-2">Cita Rasa Mendunia · Sedang Membuka</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold" style={{ color: "var(--text)" }}>
            Posisi yang{" "}
            <em className="italic" style={{ color: "var(--gold)" }}>Tersedia</em>
          </h1>
          <p className="text-sm" style={{ color: "var(--text-3)" }}>
            <span className="font-semibold" style={{ color: "var(--text)" }}>{JOBS.length}</span> lowongan terbuka
          </p>
        </div>
        <div className="gold-line mt-6 w-24" />
      </div>

      {/* Job list */}
      <div className="flex flex-col gap-4">
        {JOBS.map((job) => (
          <Link key={job.id} href={`/jobs/${job.id}`} className="card-interactive p-6 md:p-8 group block">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Category icon */}
              <div
                className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center border"
                style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
              >
                <ChefHat className="w-6 h-6" style={{ color: "var(--gold)" }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                  <h2 className="font-serif text-xl font-semibold" style={{ color: "var(--text)" }}>
                    {job.title}
                  </h2>
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ backgroundColor: TYPE_COLORS[job.type] ?? "#E8E8E8", color: TYPE_TEXT[job.type] ?? "#333" }}
                  >
                    {job.type}
                  </span>
                </div>

                <p className="text-sm line-clamp-2 mb-5" style={{ color: "var(--text-3)" }}>
                  {job.description}
                </p>

                <div
                  className="flex flex-wrap items-center gap-6 pt-4 text-xs border-t"
                  style={{ borderColor: "var(--border)", color: "var(--text-3)" }}
                >
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {job.postedAt}
                  </span>
                  <span className="font-semibold text-sm ml-auto" style={{ color: "var(--gold)" }}>
                    {job.salary}
                  </span>
                </div>
              </div>

              <div className="hidden md:flex items-center">
                <span className="btn-ghost-gold text-sm whitespace-nowrap">
                  Lihat Detail <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty fallback */}
      {JOBS.length === 0 && (
        <div className="text-center py-20">
          <p className="font-serif text-xl mb-2" style={{ color: "var(--text-2)" }}>Belum ada lowongan saat ini</p>
          <p className="text-sm" style={{ color: "var(--text-3)" }}>Pantau terus halaman ini untuk update posisi terbaru.</p>
        </div>
      )}
    </main>
  );
}
