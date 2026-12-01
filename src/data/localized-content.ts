import { profile, expertise, experiences, seo } from "./profile";
import { credentials } from "./credentials";
import type { Project } from "./projects";
import type { Language } from "@/lib/language";
import { translator } from "./translations";
import { projectCopy } from "./projects.id";

export function getProfile(language: Language) {
  if (language === "en") return profile;
  return {
    ...profile,
    tagline:
      "Membangun software yang berguna, mengeksplorasi sistem cerdas, dan mengolah data menjadi solusi nyata.",
    introduction:
      "Saya Alfin, mahasiswa Sistem Telekomunikasi yang berfokus pada software engineering. Proyek saya mencakup aplikasi web, alur kerja berbantuan AI, dan machine learning. Saat ini saya bergabung dengan tim Netmonk di Telkom Indonesia sebagai Project Manager Intern.",
    aboutLead:
      "Saya Alfin — calon Software Engineer yang senang membangun aplikasi fungsional, bereksperimen dengan AI, dan menggunakan data untuk memecahkan masalah nyata.",
    about: [
      "Saya menempuh studi Sistem Telekomunikasi di Universitas Pendidikan Indonesia. Minat saya mencakup pengembangan web, machine learning, analisis data, serta jaringan dan embedded system yang mendukungnya.",
      "Di tim Netmonk, Telkom Indonesia, saya menjalani peran Project Manager Intern dengan kontribusi pada alur produk, fitur analitik, pengujian dashboard, dan investigasi masalah teknis. Sebelumnya, di Perum Perhutani, saya mengerjakan Forsight, sistem pemantauan media dan analisis sentimen, serta sejumlah portal berita, sambil mendukung infrastruktur TI.",
      "Saya senang memahami masalah secara menyeluruh: menggali kebutuhan, menelusuri kode atau data, membangun solusi, lalu menguji perilakunya. Saya ingin berkembang dalam software engineering sambil memperdalam aplikasi berbasis AI dan sistem yang memanfaatkan data.",
    ],
    focus: ["Software Engineering", "AI Engineering", "Analisis Data"],
    photoAlt:
      "Alfin Syawalan mengenakan blazer biru tua dengan tangan terlipat",
  };
}

const expertiseCopy = [
  [
    "Software Engineering & Pengembangan Web",
    "Membangun aplikasi yang berguna dan menelusuri cara kerjanya.",
  ],
  [
    "AI & Aplikasi Cerdas",
    "Membuat prototipe machine learning dan alur kerja produk berbantuan AI.",
  ],
  [
    "Analisis Data & Machine Learning",
    "Mengeksplorasi data, mengevaluasi model, dan mengubah temuan menjadi wawasan yang berguna.",
  ],
  [
    "Database, API & Sumber Data",
    "Mengolah data terstruktur, integrasi, dan aplikasi berbasis kueri.",
  ],
  [
    "Alat & Alur Pengembangan",
    "Menulis, menguji, menelusuri masalah, mengelola versi, dan berkolaborasi dalam pengembangan software.",
  ],
  [
    "Cloud & Infrastruktur",
    "Praktik lab dan dasar-dasar cloud yang terus saya pelajari.",
  ],
  [
    "Jaringan & IoT",
    "Menghubungkan software dengan jaringan, sensor, dan sistem fisik.",
  ],
];
export function getExpertise(language: Language) {
  return expertise.map((entry, index) => ({
    ...entry,
    title: language === "id" ? expertiseCopy[index][0] : entry.title,
    description:
      language === "id" ? expertiseCopy[index][1] : entry.description,
  }));
}

const experienceCopy = [
  {
    period: "Agu 2026 — Sekarang",
    description:
      "Mendukung perencanaan sprint, diskusi kebutuhan, pemantauan progres, dan pelaporan Sprint Review untuk tim produk analitik. Berkontribusi pada alur sumber data dan dashboard Web Analytics, monitoring MONA, iterasi AI Insight Builder, pengujian, dan investigasi masalah teknis.",
  },
  {
    period: "Jan — Jun 2026",
    description:
      "Mengerjakan Forsight, sistem pemantauan media dan analisis sentimen, serta berkontribusi pada 35 portal berita. Mendukung penanganan masalah jaringan dan komputer, pemeliharaan TI, serta perangkat audiovisual.",
  },
  {
    period: "Jan 2026",
    description:
      "Memvalidasi dan menganalisis data penjualan dengan Microsoft Excel untuk pelaporan. Melakukan riset calon pelanggan dan peluang pasar, memperbarui informasi pelanggan, serta mendukung kunjungan bisnis dan laporan operasional.",
  },
  {
    period: "Jul — Des 2025",
    description:
      "Memfasilitasi pengenalan literasi digital dan berpikir komputasional bagi siswa kelas 5. Menggunakan aktivitas Scratch serta demonstrasi mobil robot Arduino untuk menjelaskan pemrograman, dan mendukung penyusunan materi serta evaluasi pembelajaran.",
  },
];
export function getExperiences(language: Language) {
  return experiences.map((entry, index) =>
    language === "id" ? { ...entry, ...experienceCopy[index] } : entry,
  );
}

const credentialCopy = [
  [
    "Kelulusan dilaporkan",
    "Kelulusan sertifikasi dilaporkan melalui unggahan LinkedIn saya. Tautan verifikasi publik belum tersedia.",
  ],
  [
    "Sertifikat pelatihan",
    "Pelatihan inovasi dengan AI. Masa berlaku yang tercantum: April 2026–April 2027; merupakan sertifikat penyelesaian pelatihan.",
  ],
  [
    "Tes simulasi",
    "Tes simulasi bahasa Inggris yang tercatat dalam riwayat kredensial saya; skor tidak dipublikasikan. Masa berlaku yang tercantum: Februari 2026–Februari 2027.",
  ],
  [
    "Kursus selesai",
    "Pembelajaran tentang generative AI, prompt engineering, dan etika AI.",
  ],
  [
    "Lab selesai",
    "Praktik menyiapkan lingkungan pengembangan aplikasi di cloud.",
  ],
  ["Lab selesai", "Praktik terpandu Compute Engine dan load balancing."],
  [
    "Kursus selesai",
    "Dasar-dasar layanan data, machine learning, dan AI di cloud.",
  ],
  ["Lab selesai", "Praktik terpandu konfigurasi jaringan dan keamanan cloud."],
  [
    "Lab selesai",
    "Praktik persiapan data untuk API machine learning di cloud.",
  ],
  ["Kursus selesai", "Konsep dasar jaringan dan keamanan cloud."],
];
export function getCredentials(language: Language) {
  return credentials.map((entry, index) =>
    language === "id"
      ? {
          ...entry,
          status: credentialCopy[index][0],
          description: credentialCopy[index][1],
        }
      : entry,
  );
}

export function localizeProject(project: Project, language: Language): Project {
  if (language === "en") return project;
  const copy = projectCopy[project.id];
  const result = {
    ...project,
    ...copy,
    organization: translator(language)(project.organization),
    focus: project.focus.map(translator(language)),
    period: project.period?.replace("Aug", "Agu") ?? null,
  };
  return { ...result, visualLabel: result.summary };
}

export function getSeo(language: Language) {
  const t = translator(language);
  return language === "en"
    ? seo
    : {
        ...seo,
        description:
          "Portofolio Alfin Syawalan, calon Software Engineer dan mahasiswa Sistem Telekomunikasi dengan proyek pengembangan web, AI, machine learning, serta analisis data. Jelajahi karya, keahlian, dan pengalaman di Telkom Indonesia dan Perum Perhutani.",
        keywords: [
          ...seo.keywords,
          t("Software Engineering"),
          t("Data Analytics"),
        ],
      };
}
