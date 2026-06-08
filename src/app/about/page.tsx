import Link from "next/link";
import { Users, MapPin, Store, Award, ArrowRight, Heart, Globe, Star } from "lucide-react";

const STATS = [
  { value: "10", label: "Tahun Berdiri", icon: Award },
  { value: "12+", label: "Outlet", icon: Store },
  { value: "500+", label: "Anggota Tim", icon: Users },
  { value: "4", label: "Kota", icon: MapPin },
];

const VALUES = [
  {
    icon: Heart,
    title: "Dari Hati ke Piring",
    desc: "Setiap hidangan yang kami sajikan adalah karya — diracik dengan cinta, disajikan dengan kebanggaan, dan dinikmati bersama.",
  },
  {
    icon: Globe,
    title: "Cita Rasa Tanpa Batas",
    desc: "Kami menghadirkan cita rasa Indonesia yang kaya dengan sentuhan modern, membawa masakan lokal ke panggung dunia.",
  },
  {
    icon: Star,
    title: "Kualitas Tak Pernah Dikompromikan",
    desc: "Bahan baku pilihan, proses yang higienis, dan standar rasa yang konsisten di setiap outlet kami.",
  },
  {
    icon: Users,
    title: "Keluarga yang Tumbuh Bersama",
    desc: "Tim kami adalah keluarga besar. Kami tumbuh, belajar, dan merayakan setiap pencapaian bersama-sama.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "var(--bg-raised)" }}>
        <div className="gold-line" />
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="label-xs mb-4">Tentang Kami</p>
            <h1
              className="font-serif font-bold leading-[1.1] mb-6"
              style={{ fontSize: "clamp(2.4rem, 6vw, 4.5rem)", color: "var(--text)" }}
            >
              Menghadirkan
              <br />
              <em className="italic" style={{ color: "var(--gold)" }}>Cita Rasa</em>
              <br />
              yang Diingat.
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: "var(--text-2)", maxWidth: "520px" }}>
              Cita Rasa Mendunia adalah perusahaan F&B Indonesia yang berdiri sejak 2014. Berawal dari satu warung sederhana di Jakarta, kini kami hadir di 4 kota dengan 12+ outlet yang melayani ribuan tamu setiap harinya.
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ backgroundColor: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div
            className="grid grid-cols-2 md:grid-cols-4 border rounded-2xl overflow-hidden -mt-6 shadow-sm divide-x divide-y md:divide-y-0"
            style={{ borderColor: "var(--border)" }}
          >
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="flex flex-col items-center text-center py-8 px-4"
                  style={{ backgroundColor: "var(--bg-card)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ backgroundColor: "rgba(184,128,16,0.1)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "var(--gold)" }} />
                  </div>
                  <span className="font-serif text-3xl font-bold mb-1" style={{ color: "var(--text)" }}>
                    {s.value}
                  </span>
                  <span className="label-xs" style={{ marginBottom: 0 }}>{s.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CERITA KAMI ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-8 relative overflow-hidden">
              <div className="gold-line absolute top-0 left-0 right-0" />
              <p className="label-xs mb-3">01 · Visi</p>
              <h2 className="font-serif text-2xl font-bold mb-4" style={{ color: "var(--gold)" }}>
                Mendunia dari Indonesia
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
                Kami bermimpi bahwa masakan Indonesia dapat dinikmati dan dikenal di seluruh penjuru dunia — dengan tetap menjaga keaslian cita rasa dan kekayaan budaya kuliner nusantara.
              </p>
            </div>
            <div className="card p-8 relative overflow-hidden">
              <div className="gold-line absolute top-0 left-0 right-0" />
              <p className="label-xs mb-3">02 · Misi</p>
              <h2 className="font-serif text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>
                Kualitas di Setiap Suapan
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
                Menyajikan makanan berkualitas tinggi dengan bahan-bahan lokal pilihan, pelayanan yang tulus dari hati, dan pengalaman makan yang selalu berkesan untuk setiap tamu.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg-raised)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="label-xs mb-2">Yang Membuat Kami Berbeda</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold" style={{ color: "var(--text)" }}>
              Nilai-Nilai yang Kami{" "}
              <em className="italic" style={{ color: "var(--gold)" }}>Pegang</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="card p-6 flex gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(184,128,16,0.1)" }}
                  >
                    <Icon className="w-5 h-5" style={{ color: "var(--gold)" }} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1.5 text-sm" style={{ color: "var(--text)" }}>{v.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BUDAYA KERJA ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="card p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
            <div className="gold-line absolute top-0 left-0 right-0" />
            <div className="flex-1">
              <p className="label-xs mb-3">Bergabunglah dengan Keluarga Kami</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4" style={{ color: "var(--text)" }}>
                Di Sini, Anda Bukan
                <br />
                Sekadar{" "}
                <em className="italic" style={{ color: "var(--gold)" }}>Karyawan.</em>
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-2)" }}>
                Di Cita Rasa Mendunia, setiap anggota tim adalah bagian dari keluarga besar. Kami tumbuh bersama, belajar dari satu sama lain, dan merayakan setiap pencapaian — sekecil apapun itu. Budaya kami hangat, inklusif, dan saling mendukung.
              </p>
              <Link href="/jobs" className="btn-gold inline-flex">
                Lihat Posisi Tersedia <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div
              className="w-full md:w-48 h-36 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: "rgba(184,128,16,0.08)", border: "1px solid var(--border)" }}
            >
              <span
                className="font-serif font-black select-none"
                style={{ fontSize: "7rem", color: "var(--gold)", opacity: 0.25, lineHeight: 1 }}
              >
                CRM
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
