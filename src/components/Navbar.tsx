"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Lowongan", href: "/jobs" },
  { label: "Tentang Kami", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: "var(--bg)",
        borderBottom: "1px solid var(--border)",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.png"
              alt="Cita Rasa Mendunia"
              width={36}
              height={36}
              className="h-9 w-auto"
            />
            <div className="flex flex-col leading-none">
              <span
                className="font-serif text-base font-bold tracking-tight"
                style={{ color: "var(--text)" }}
              >
                Cita Rasa Mendunia
              </span>
              <span
                className="text-[10px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--gold)" }}
              >
                Karir
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium transition-colors duration-200"
                style={{ color: isActive(link.href) ? "var(--text)" : "var(--text-2)" }}
              >
                {link.label}
                {isActive(link.href) && (
                  <span
                    className="absolute -bottom-0.5 left-0 right-0 h-px rounded-full"
                    style={{ backgroundColor: "var(--gold)" }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link href="/login" className="btn-ghost-gold text-sm">
              Masuk
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{ color: "var(--text-2)" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t px-6 py-4 flex flex-col gap-1"
          style={{ backgroundColor: "var(--bg-raised)", borderColor: "var(--border)" }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-sm font-medium transition-colors"
              style={{ color: isActive(link.href) ? "var(--gold)" : "var(--text-2)" }}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 mt-1 border-t" style={{ borderColor: "var(--border)" }}>
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="btn-gold w-full text-sm"
            >
              Masuk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
