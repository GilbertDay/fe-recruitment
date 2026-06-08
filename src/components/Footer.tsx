import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-raised)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-3">
              <Image src="/logo.png" alt="Cita Rasa Mendunia" width={30} height={30} className="h-8 w-auto" />
              <div className="leading-none">
                <p className="font-serif text-sm font-bold" style={{ color: "var(--text)" }}>Cita Rasa Mendunia</p>
                <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--gold)" }}>Karir</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-3)" }}>
              Portal karir resmi Cita Rasa Mendunia. Bergabunglah dengan tim kami dan wujudkan passion kuliner Anda.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-12">
            <div>
              <p className="label-xs mb-3">Navigasi</p>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Beranda", href: "/" },
                  { label: "Lowongan", href: "/jobs" },
                  { label: "Tentang Kami", href: "/about" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: "var(--text-2)" }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="label-xs mb-3">Kontak</p>
              <div className="flex flex-col gap-2.5 text-sm" style={{ color: "var(--text-2)" }}>
                <span className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--gold)" }} />
                  karir@citarasamendunia.id
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--gold)" }} />
                  (021) 1234-5678
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--gold)" }} />
                  Jakarta · Bandung · Surabaya · Bali
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="surface-line my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style={{ color: "var(--text-3)" }}>
          <span>© 2026 PT Cita Rasa Mendunia. Semua hak dilindungi.</span>
          <span>Portal Karir Resmi</span>
        </div>
      </div>
    </footer>
  );
}
