"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, Lock, User } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/jobs"), 800);
  };

  return (
    <main className="min-h-[calc(100vh-64px)] grid md:grid-cols-2">
      {/* ── LEFT: Editorial panel ── */}
      <div
        className="hidden md:flex flex-col justify-between p-12 lg:p-16 border-r relative overflow-hidden"
        style={{ backgroundColor: "var(--bg-raised)", borderColor: "var(--border)" }}
      >
        {/* Watermark */}
        <div
          className="absolute -bottom-8 -left-4 font-serif font-black leading-none select-none pointer-events-none"
          style={{ fontSize: "14rem", color: "var(--border)", opacity: 0.5, lineHeight: 1 }}
          aria-hidden
        >
          C
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <Image src="/logo.png" alt="Cita Rasa Mendunia" width={32} height={32} className="h-8 w-auto" />
            <div className="leading-none">
              <p className="font-serif text-sm font-bold" style={{ color: "var(--text)" }}>Cita Rasa Mendunia</p>
              <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--gold)" }}>Karir</p>
            </div>
          </div>

          <div className="gold-line mb-10 w-16" />

          <h2
            className="font-serif font-bold leading-[1.1] mb-6"
            style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", color: "var(--text)" }}
          >
            Passion
            <br />
            Kuliner
            <br />
            <em className="italic" style={{ color: "var(--gold)" }}>Butuh</em>
            <br />
            Panggung.
          </h2>

          <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)", maxWidth: "280px" }}>
            Cita Rasa Mendunia membuka pintu bagi setiap insan yang berdedikasi dan mencintai dunia F&B. Ini saatnya Anda.
          </p>
        </div>

        <div className="relative z-10">
          <div className="surface-line mb-5" />
          <p className="label-xs mb-2">Outlet kami tersebar di</p>
          <div className="flex items-center gap-4 text-sm font-medium" style={{ color: "var(--text-2)" }}>
            <span>Jakarta</span>
            <span style={{ color: "var(--border)" }}>·</span>
            <span>Bandung</span>
            <span style={{ color: "var(--border)" }}>·</span>
            <span>Surabaya</span>
            <span style={{ color: "var(--border)" }}>·</span>
            <span>Bali</span>
          </div>
        </div>
      </div>

      {/* ── RIGHT: Form ── */}
      <div
        className="flex flex-col justify-center p-8 md:p-12 lg:p-16"
        style={{ backgroundColor: "var(--bg)" }}
      >
        <div className="w-full max-w-sm mx-auto">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 md:hidden">
            <Image src="/logo.png" alt="Cita Rasa Mendunia" width={28} height={28} className="h-7 w-auto" />
            <div className="leading-none">
              <p className="font-serif text-sm font-bold" style={{ color: "var(--text)" }}>Cita Rasa Mendunia</p>
              <p className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--gold)" }}>Karir</p>
            </div>
          </div>

          <h1 className="font-serif text-2xl font-bold mb-1" style={{ color: "var(--text)" }}>
            {isLogin ? "Selamat Datang" : "Buat Akun Baru"}
          </h1>
          <p className="text-sm mb-8" style={{ color: "var(--text-2)" }}>
            {isLogin
              ? "Masuk untuk melihat dan melamar posisi yang tersedia"
              : "Daftar dan mulai perjalanan karir Anda bersama kami"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <label className="label-xs">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-3)" }} />
                  <input type="text" required placeholder="Nama lengkap Anda" className="field pl-6" />
                </div>
              </div>
            )}

            <div>
              <label className="label-xs">Alamat Email</label>
              <div className="relative">
                <Mail className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-3)" }} />
                <input type="email" required placeholder="email@contoh.com" className="field pl-6" />
              </div>
            </div>

            <div>
              <label className="label-xs">Password</label>
              <div className="relative">
                <Lock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--text-3)" }} />
                <input type="password" required placeholder="••••••••" className="field pl-6" />
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-xs font-medium" style={{ color: "var(--gold)" }}>
                  Lupa password?
                </button>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-gold w-full mt-2">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Memproses...
                </span>
              ) : (
                <>{isLogin ? "Masuk" : "Buat Akun"}<ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="surface-line my-8" />

          <p className="text-center text-sm" style={{ color: "var(--text-2)" }}>
            {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
            <button
              type="button"
              onClick={() => setIsLogin((v) => !v)}
              className="font-semibold hover:underline underline-offset-2"
              style={{ color: "var(--gold)" }}
            >
              {isLogin ? "Daftar sekarang" : "Masuk di sini"}
            </button>
          </p>

          <p className="text-center text-xs mt-6" style={{ color: "var(--text-3)" }}>
            Dengan masuk, Anda menyetujui{" "}
            <Link href="#" className="underline">Syarat & Ketentuan</Link> dan{" "}
            <Link href="#" className="underline">Kebijakan Privasi</Link> kami.
          </p>
        </div>
      </div>
    </main>
  );
}
