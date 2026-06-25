import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JobsProvider } from "@/context/JobsContext";
import { getJobs } from "@/lib/jobs";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Karir - Cita Rasa Mendunia",
  description: "Bergabunglah dengan keluarga Cita Rasa Mendunia. Temukan lowongan kerja di bidang F&B dan wujudkan passion kuliner Anda bersama kami.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jobs = await getJobs();

  return (
    <html lang="id">
      <body
        className={`${playfair.variable} ${jakarta.variable} min-h-screen flex flex-col antialiased`}
      >
        <JobsProvider initialJobs={jobs}>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </JobsProvider>
      </body>
    </html>
  );
}
