import Link from "next/link";
import { Users, Store, Award, ArrowRight, Heart, Globe, Star, Leaf, Coffee, ShoppingBag, UtensilsCrossed } from "lucide-react";

const STATS = [
  { value: "2012", label: "Tahun Berdiri", icon: Award },
  { value: "12+", label: "Outlet", icon: Store },
  { value: "150", label: "Karyawan Aktif", icon: Users },
  { value: "10+", label: "Brand Aktif", icon: Globe },
];

const TIMELINE = [
  {
    year: "2010",
    title: "Awal Mula",
    desc: "Pendiri Yudi Tri Sanjaya mulai berjualan bakpia keliling sebagai pedagang mobile - unggul lewat kualitas premium dan cita rasa yang khas.",
  },
  {
    year: "2012",
    title: "Bakpiaku Lahir",
    desc: "Brand Bakpiaku resmi diluncurkan. CV. SENJAFOOD INDONESIA berdiri sebagai produsen pada 9 Juni 2012.",
  },
  {
    year: "2017",
    title: "Merambah Dunia Kopi",
    desc: "ETECE Roastery hadir mengembangkan biji kopi premium, disusul Senja Coffee sebagai konsep kedai kopi nasional.",
  },
  {
    year: "2020",
    title: "Inovasi Camilan",
    desc: "Apika Almond Crispy diluncurkan - camilan kekinian berbasis almond dengan cita rasa premium dan kemasan menarik.",
  },
  {
    year: "2021",
    title: "Era Digital & Ekspansi",
    desc: "Kamumau.com marketplace diluncurkan untuk oleh-oleh lokal. Bakpiamu (bakpia kukus) hadir sebagai varian produk baru.",
  },
  {
    year: "2022",
    title: "Transformasi Perusahaan",
    desc: "CV. SENJAFOOD resmi bertransformasi menjadi PT. CITA RASA MENDUNIA, mengkonsolidasi seluruh lini bisnis di bawah satu payung.",
  },
];

const CATEGORY_STYLE: Record<string, { bg: string; color: string }> = {
  Kuliner: { bg: "rgba(184,128,16,0.12)", color: "var(--gold)" },
  Kopi: { bg: "rgba(120,70,20,0.12)", color: "#8b5e2a" },
  Snack: { bg: "rgba(20,130,80,0.10)", color: "#1a7a50" },
  Digital: { bg: "rgba(30,90,190,0.10)", color: "#2a5bbf" },
  Rempah: { bg: "rgba(200,80,30,0.10)", color: "#bf4a1a" },
};

const BRANDS = [
  { name: "Bakpiaku", desc: "Bakpia panggang premium, berbagai varian rasa. Bersertifikat PIRT & Halal.", category: "Kuliner", icon: UtensilsCrossed },
  { name: "Bakpiamu", desc: "Bakpia kukus cita rasa premium dengan proses higienis. Bersertifikat PIRT & Halal.", category: "Kuliner", icon: UtensilsCrossed },
  { name: "SENJA Coffee", desc: "Kedai kopi premium skala nasional, mengutamakan kualitas rasa dan suasana.", category: "Kopi", icon: Coffee },
  { name: "ETECE Roastery", desc: "Roastery kopi premium pemasok hotel, restoran, dan kafe seluruh Indonesia.", category: "Kopi", icon: Coffee },
  { name: "Apika Cookies", desc: "Almond crispy snack premium dalam berbagai varian, kemasan menarik.", category: "Snack", icon: Star },
  { name: "Kamumau.com", desc: "Marketplace oleh-oleh dan produk lokal pilihan PT. Cita Rasa Mendunia.", category: "Digital", icon: ShoppingBag },
  { name: "Karya Sop Ayam", desc: "Restoran sop ayam dengan cita rasa autentik dari bahan-bahan berkualitas.", category: "Kuliner", icon: UtensilsCrossed },
  { name: "Berkat Asia", desc: "Restoran mi goreng, nasi goreng, bakpia kukus, dan kwetiau dengan bahan segar.", category: "Kuliner", icon: UtensilsCrossed },
  { name: "Broeder Coffee & Bakery", desc: "Perpaduan bluder bread klasik dan minuman specialty dengan bahan premium.", category: "Kopi", icon: Coffee },
  { name: "Dapur Nusantara Raya", desc: "Pemasok rempah organik khas Indonesia untuk bisnis kuliner dan rumah tangga.", category: "Rempah", icon: Leaf },
];

const VALUES = [
  {
    icon: Heart,
    title: "Cinta Indonesia",
    desc: "Setiap produk kami lahir dari kecintaan terhadap kekayaan kuliner lokal Indonesia - dibuat dengan hati, untuk bangsa.",
  },
  {
    icon: Globe,
    title: "Cita Rasa Mendunia",
    desc: "Kami menghadirkan produk lokal Indonesia dengan standar kualitas dunia - membuktikan bahwa lokal bisa mendunia.",
  },
  {
    icon: Star,
    title: "Kualitas Tak Pernah Dikompromikan",
    desc: "Bahan baku pilihan, proses higienis, dan standar rasa yang konsisten di setiap produk dan unit bisnis kami.",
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
            <p className="text-lg leading-relaxed mb-3" style={{ color: "var(--text-2)", maxWidth: "540px" }}>
              PT. Cita Rasa Mendunia adalah perusahaan F&B Indonesia yang berdiri sejak 2012. Berawal dari seorang pedagang bakpia keliling di Yogyakarta, kini kami mengelola 20+ unit bisnis dengan 10+ brand aktif.
            </p>
            <p className="text-base font-semibold font-serif italic" style={{ color: "var(--gold)" }}>
              "Cinta Indonesia dari produk lokalnya."
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="pt-10 pb-4" style={{ backgroundColor: "var(--bg)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div
            className="grid grid-cols-2 md:grid-cols-4 border rounded-2xl overflow-hidden shadow-sm divide-x divide-y md:divide-y-0"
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

      {/* ── VISI / MISI ── */}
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
                Kami bermimpi bahwa produk lokal Indonesia dapat dinikmati dan dikenal di seluruh penjuru dunia - dengan tetap menjaga keaslian cita rasa dan kekayaan budaya kuliner nusantara.
              </p>
            </div>
            <div className="card p-8 relative overflow-hidden">
              <div className="gold-line absolute top-0 left-0 right-0" />
              <p className="label-xs mb-3">02 · Misi</p>
              <h2 className="font-serif text-2xl font-bold mb-4" style={{ color: "var(--text)" }}>
                Menginspirasi Lewat Inovasi Lokal
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>
                Menginspirasi, berinovasi, dan menciptakan brand berkualitas yang mengangkat produk lokal Indonesia ke panggung nasional dan internasional - dengan pelayanan tulus dan standar rasa yang tak pernah dikompromikan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIMELINE SEJARAH ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg-raised)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="label-xs mb-2">Perjalanan Kami</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold" style={{ color: "var(--text)" }}>
              Dari Pedagang Keliling ke{" "}
              <em className="italic" style={{ color: "var(--gold)" }}>PT. Cita Rasa Mendunia</em>
            </h2>
          </div>

          <div className="relative">
            {/* vertical line */}
            <div
              className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
              style={{ backgroundColor: "var(--border)", transform: "translateX(-50%)" }}
            />

            <div className="flex flex-col gap-0">
              {TIMELINE.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div key={item.year} className="relative flex items-center md:gap-0 gap-4 mb-8 md:mb-0">
                    {/* desktop: alternating left/right */}
                    <div className={`hidden md:flex w-full items-center ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
                      {/* content side */}
                      <div className={`w-5/12 ${isLeft ? "text-right pr-10" : "text-left pl-10"}`}>
                        <div className={`card p-6 inline-block w-full`}>
                          <p
                            className="font-serif text-4xl font-black mb-2 leading-none"
                            style={{ color: "var(--gold)", opacity: 0.35 }}
                          >
                            {item.year}
                          </p>
                          <h3 className="font-semibold text-sm mb-2" style={{ color: "var(--text)" }}>
                            {item.title}
                          </h3>
                          <p className="text-xs leading-relaxed" style={{ color: "var(--text-3)" }}>
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      {/* center dot */}
                      <div className="w-2/12 flex justify-center relative z-10">
                        <div
                          className="w-4 h-4 rounded-full border-2 bg-white"
                          style={{ borderColor: "var(--gold)", backgroundColor: "var(--bg-raised)" }}
                        />
                      </div>

                      {/* empty side */}
                      <div className="w-5/12" />
                    </div>

                    {/* mobile: vertical stack */}
                    <div className="md:hidden flex gap-4 w-full">
                      <div className="flex flex-col items-center">
                        <div
                          className="w-3 h-3 rounded-full shrink-0 mt-1.5"
                          style={{ backgroundColor: "var(--gold)" }}
                        />
                        {i < TIMELINE.length - 1 && (
                          <div className="w-px flex-1 mt-1" style={{ backgroundColor: "var(--border)" }} />
                        )}
                      </div>
                      <div className="card p-5 flex-1 mb-4">
                        <p
                          className="font-serif text-3xl font-black mb-1 leading-none"
                          style={{ color: "var(--gold)", opacity: 0.35 }}
                        >
                          {item.year}
                        </p>
                        <h3 className="font-semibold text-sm mb-1.5" style={{ color: "var(--text)" }}>
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--text-3)" }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg)" }}>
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

      {/* ── BRAND PORTFOLIO ── */}
      <section className="py-20" style={{ backgroundColor: "var(--bg-raised)" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="label-xs mb-2">Ekosistem Bisnis</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold" style={{ color: "var(--text)" }}>
              Brand yang Kami{" "}
              <em className="italic" style={{ color: "var(--gold)" }}>Bangun</em>
            </h2>
            <p className="text-sm mt-3 max-w-lg mx-auto" style={{ color: "var(--text-3)" }}>
              Dari bakpia hingga kopi, dari marketplace digital hingga rempah organik - setiap brand lahir dari semangat yang sama.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BRANDS.map((b) => {
              const Icon = b.icon;
              const style = CATEGORY_STYLE[b.category];
              return (
                <div key={b.name} className="card-interactive p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "rgba(184,128,16,0.1)" }}
                    >
                      <Icon className="w-4 h-4" style={{ color: "var(--gold)" }} />
                    </div>
                    <span
                      className="label-xs text-[10px] px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: style.bg,
                        color: style.color,
                        marginBottom: 0,
                        letterSpacing: "0.08em",
                      }}
                    >
                      {b.category}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1" style={{ color: "var(--text)" }}>{b.name}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-3)" }}>{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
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
                Di PT. Cita Rasa Mendunia, setiap anggota tim adalah bagian dari keluarga besar. Kami tumbuh bersama, belajar dari satu sama lain, dan merayakan setiap pencapaian - sekecil apapun itu. Budaya kami hangat, inklusif, dan saling mendukung.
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
