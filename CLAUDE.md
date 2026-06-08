@AGENTS.md

# Cita Rasa Mendunia — Portal Karir

Website karir resmi milik **PT Cita Rasa Mendunia**, perusahaan F&B (Food & Beverage) Indonesia.
Ini **bukan** platform rekrutmen umum — hanya untuk lowongan yang dibuka oleh Cita Rasa Mendunia sendiri.

## Tentang Perusahaan

- **Bidang:** Food & Beverage (F&B)
- **Berdiri:** 2014
- **Outlet:** 12+ outlet di Jakarta, Bandung, Surabaya, dan Bali
- **Tim:** 500+ karyawan

## Struktur Route

| Route | Halaman |
|---|---|
| `/` | Home — hero, stats, posisi terbuka, alasan bergabung, CTA |
| `/login` | Login / Daftar akun pelamar |
| `/jobs` | Daftar posisi yang sedang dibuka |
| `/jobs/[id]` | Detail posisi (SSG via `generateStaticParams`) |
| `/jobs/[id]/apply` | Wizard lamaran 6 langkah (client component) |
| `/about` | Tentang Cita Rasa Mendunia |

## Data Lowongan

Mock data di `src/lib/jobs.ts` — posisi **F&B** yang realistis:
1. Restaurant Manager (Jakarta Selatan)
2. Head Chef (Bandung)
3. Barista Senior (Surabaya)

Tambah lowongan baru: tambahkan objek ke array `JOBS` di `src/lib/jobs.ts`.
Field `company` tidak perlu ditampilkan di UI — selalu "Cita Rasa Mendunia" (lihat konstanta `COMPANY`).

## Design System

- **Font:** Playfair Display (serif, heading) + Plus Jakarta Sans (sans, body)
- **Mode:** Light mode saja — tidak ada ThemeProvider / ThemeToggle
- **Logo:** `public/logo.png`
- **CSS vars utama** (`src/app/globals.css`):
  - `--bg`, `--bg-raised`, `--bg-card` — background bertingkat (warm cream)
  - `--border`, `--border-faint`
  - `--text`, `--text-2`, `--text-3` — hierarki teks
  - `--gold`, `--gold-2`, `--gold-glow` — aksen utama amber

## Utility Classes Kustom

| Class | Fungsi |
|---|---|
| `.field` | Input dengan border bawah saja |
| `.card` | Kartu statis |
| `.card-interactive` | Kartu dengan hover gold border + lift |
| `.btn-gold` | Tombol solid amber |
| `.btn-ghost-gold` | Tombol outline amber |
| `.label-xs` | Label uppercase kecil |
| `.gold-line` | Garis gradien emas (kiri ke kanan) |
| `.surface-line` | Garis pemisah tipis |
| `.font-serif` | Terapkan Playfair Display |

## File Penting

```
src/
  app/
    globals.css          # Design tokens & utility classes
    layout.tsx           # Root layout — Navbar + Footer
    page.tsx             # Home (career landing page)
    login/page.tsx
    jobs/page.tsx
    jobs/[id]/page.tsx
    jobs/[id]/apply/page.tsx
    about/page.tsx
  components/
    Navbar.tsx           # Sticky, branding "Cita Rasa Mendunia · Karir"
    Footer.tsx           # Kontak & navigasi
    RecruitmentWizard.tsx  # Wizard 6 langkah
  lib/
    jobs.ts              # Job interface, JOBS[], COMPANY, getJobById()
```
