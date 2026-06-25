import Link from "next/link";
import { getJobs, formatType } from "@/lib/jobs";
import { MapPin, ArrowRight, ChefHat } from "lucide-react";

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

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-10">
        <p className="label-xs mb-2">Cita Rasa Mendunia · Sedang Membuka</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold" style={{ color: "var(--text)" }}>
            Posisi yang{" "}
            <em className="italic" style={{ color: "var(--gold)" }}>Tersedia</em>
          </h1>
          <p className="text-sm" style={{ color: "var(--text-3)" }}>
            <span className="font-semibold" style={{ color: "var(--text)" }}>{jobs.length}</span> lowongan terbuka
          </p>
        </div>
        <div className="gold-line mt-6 w-24" />
      </div>

      <div className="flex flex-col gap-4">
        {jobs.map((job) => {
          const typeKey = job.type.toLowerCase();
          return (
            <Link key={job.id} href={`/jobs/${job.slug}`} className="card-interactive group block">
              <div className="p-6 md:p-8">
                {/* Top row */}
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border"
                    style={{ backgroundColor: "var(--bg)", borderColor: "var(--border)" }}
                  >
                    <ChefHat className="w-5 h-5" style={{ color: "var(--gold)" }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="label-xs">{job.department}</span>
                      <span
                        className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: TYPE_COLORS[typeKey] ?? "#E8E8E8",
                          color: TYPE_TEXT[typeKey] ?? "#333",
                        }}
                      >
                        {formatType(job.type)}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl font-semibold" style={{ color: "var(--text)" }}>
                      {job.name}
                    </h2>
                  </div>

                  <ArrowRight
                    className="hidden md:block w-5 h-5 shrink-0 mt-1 transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--text-3)" }}
                  />
                </div>

                {/* Skills */}
                {job.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-3 py-1 rounded-full border"
                        style={{
                          borderColor: "var(--gold)",
                          color: "var(--gold)",
                          backgroundColor: "rgba(184,128,16,0.06)",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {/* Benefits */}
                {job.benefits && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.benefits.split("\n").filter(Boolean).map((benefit) => (
                      <span
                        key={benefit}
                        className="text-xs font-medium px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: "var(--bg-raised)",
                          color: "var(--text-2)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        ✓ {benefit}
                      </span>
                    ))}
                  </div>
                )}

                {/* Bottom row */}
                <div
                  className="flex flex-wrap items-center gap-5 pt-4 text-xs border-t"
                  style={{ borderColor: "var(--border)", color: "var(--text-3)" }}
                >
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Yogyakarta
                  </span>
                  {job.salary ? (
                    <span className="font-semibold text-sm" style={{ color: "var(--gold)" }}>
                      {job.salary}
                    </span>
                  ) : (
                    <span className="text-xs italic" style={{ color: "var(--text-3)" }}>
                      Gaji kompetitif
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {jobs.length === 0 && (
        <div className="text-center py-20">
          <p className="font-serif text-xl mb-2" style={{ color: "var(--text-2)" }}>Belum ada lowongan saat ini</p>
          <p className="text-sm" style={{ color: "var(--text-3)" }}>Pantau terus halaman ini untuk update posisi terbaru.</p>
        </div>
      )}
    </main>
  );
}
