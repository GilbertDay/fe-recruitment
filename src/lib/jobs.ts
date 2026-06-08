export interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  fullDescription: string;
  requirements: string[];
  benefits: string[];
  category: string;
  experience: string;
  postedAt: string;
}

export const COMPANY = "Cita Rasa Mendunia";

export const JOBS: Job[] = [
  {
    id: "1",
    title: "Restaurant Manager",
    location: "Jakarta Selatan",
    type: "Full-time",
    salary: "Rp 8 – 12 jt / bln",
    description: "Memimpin operasional harian restoran, memastikan standar pelayanan terjaga dan tamu mendapatkan pengalaman makan yang tak terlupakan.",
    fullDescription: "Sebagai Restaurant Manager di Cita Rasa Mendunia, Anda akan memimpin seluruh operasional outlet — mulai dari manajemen tim, quality control, hingga kepuasan tamu. Anda adalah wajah dari standar layanan kami di lapangan. Posisi ini cocok untuk pemimpin yang bersemangat, detail-oriented, dan mencintai industri F&B. Anda akan bekerja langsung di bawah Area Manager dan menjadi tulang punggung outlet kami di Jakarta Selatan.",
    requirements: [
      "Minimal 3 tahun pengalaman di industri F&B, minimal 1 tahun di posisi manajemen",
      "Memiliki kemampuan leadership yang kuat dan kemampuan memotivasi tim",
      "Familiar dengan sistem POS restoran dan laporan operasional",
      "Mampu mengelola food cost, labor cost, dan inventory",
      "Berorientasi pada kepuasan tamu dan standar kualitas tinggi",
      "Bersedia bekerja shift, termasuk akhir pekan dan hari libur",
    ],
    benefits: [
      "Gaji kompetitif + tunjangan jabatan",
      "Makan gratis 1x sehari saat shift",
      "Diskon 30% di seluruh outlet Cita Rasa Mendunia",
      "BPJS Kesehatan & Ketenagakerjaan",
      "THR dan bonus performa tahunan",
      "Jenjang karir yang jelas hingga Area Manager",
    ],
    category: "Operasional",
    experience: "Senior (3+ tahun di F&B)",
    postedAt: "2 hari lalu",
  },
  {
    id: "2",
    title: "Head Chef",
    location: "Bandung",
    type: "Full-time",
    salary: "Rp 10 – 15 jt / bln",
    description: "Memimpin dapur, mengembangkan menu, dan memastikan setiap hidangan yang keluar mencerminkan cita rasa terbaik Cita Rasa Mendunia.",
    fullDescription: "Cita Rasa Mendunia sedang membuka outlet baru di Bandung dan kami membutuhkan Head Chef yang visioner untuk memimpin dapur kami. Anda akan bertanggung jawab atas seluruh operasional dapur, kreasi dan pengembangan menu musiman, pelatihan tim kitchen, serta menjaga standar kebersihan dan keamanan pangan (food safety) sesuai standar nasional. Ini adalah kesempatan langka untuk meninggalkan jejak nyata dalam karya kuliner kami.",
    requirements: [
      "Minimal 4 tahun pengalaman sebagai Chef, minimal 1–2 tahun sebagai Head Chef / Sous Chef",
      "Menguasai berbagai teknik memasak, terutama masakan Asia dan Western Fusion",
      "Berpengalaman dalam pengembangan menu dan costing bahan baku",
      "Memiliki sertifikat food handler / food safety (diutamakan)",
      "Mampu memimpin dan melatih tim kitchen hingga 10 orang",
      "Kreatif, presisi, dan memiliki passion tinggi terhadap kuliner",
    ],
    benefits: [
      "Gaji sangat kompetitif + tunjangan jabatan Head Chef",
      "Makan gratis setiap hari saat shift",
      "Diskon 30% di seluruh outlet Cita Rasa Mendunia",
      "BPJS Kesehatan & Ketenagakerjaan",
      "Budget riset menu dan food tasting",
      "Pelatihan kuliner lanjutan yang ditanggung perusahaan",
    ],
    category: "Kitchen",
    experience: "Senior (4+ tahun)",
    postedAt: "4 hari lalu",
  },
  {
    id: "3",
    title: "Barista Senior",
    location: "Surabaya",
    type: "Full-time",
    salary: "Rp 4,5 – 6,5 jt / bln",
    description: "Menyajikan minuman berkualitas tinggi, menciptakan pengalaman ngopi yang berkesan, dan menjadi wajah ramah Cita Rasa Mendunia untuk setiap tamu.",
    fullDescription: "Kami mencari Barista Senior yang tidak hanya mahir meracik kopi, tetapi juga mencintai seni pelayanan. Di Cita Rasa Mendunia Surabaya, Anda akan menjadi bagian dari tim F&B yang solid, bertanggung jawab atas kualitas minuman, pengelolaan station bar, serta membantu melatih barista junior. Kami percaya bahwa secangkir kopi yang sempurna dimulai dari orang yang tepat.",
    requirements: [
      "Minimal 2 tahun pengalaman sebagai Barista",
      "Menguasai teknik espresso, manual brew, dan latte art dasar",
      "Memiliki sertifikat barista (diutamakan, misalnya SCAE/SCA)",
      "Ramah, komunikatif, dan berorientasi pada kepuasan tamu",
      "Bersedia bekerja shift, termasuk akhir pekan",
      "Berpengalaman dalam mengelola stok bahan baku bar",
    ],
    benefits: [
      "Gaji kompetitif sesuai pengalaman",
      "Makan gratis 1x sehari saat shift",
      "Diskon 30% di seluruh outlet Cita Rasa Mendunia",
      "BPJS Kesehatan & Ketenagakerjaan",
      "Program sertifikasi barista ditanggung perusahaan",
      "Lingkungan kerja yang positif dan suportif",
    ],
    category: "Beverage",
    experience: "Mid-level (2+ tahun)",
    postedAt: "1 minggu lalu",
  },
];

export function getJobById(id: string): Job | undefined {
  return JOBS.find((j) => j.id === id);
}
