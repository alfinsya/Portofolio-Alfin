import type { Project } from "./projects";

// Project names and technology names retain their original spelling.
type ProjectCopy = Pick<
  Project,
  | "summary"
  | "description"
  | "problem"
  | "contribution"
  | "approach"
  | "outcome"
  | "limitations"
  | "status"
  | "category"
>;
export const projectCopy: Record<string, ProjectCopy> = {
  "web-analytics-engineering": {
    category: "Software Engineering / Pengembangan Produk",
    status: "Berlangsung · tahap implementasi beragam",
    summary: "Meningkatkan keandalan alur kerja analitik.",
    description:
      "Berkontribusi pada fitur produk analitik, alur sumber data, perilaku dashboard, dan pengujian software bersama tim produk. Pekerjaan mencakup perilaku sumber data GA4, alur kueri, konsistensi widget, serta pengalaman analisis berbantuan AI.",
    problem:
      "Pembuat dashboard membutuhkan koneksi data yang andal serta hasil filter, kueri, dan visualisasi yang konsisten.",
    contribution:
      "Sebagai Project Manager Intern dengan kontribusi teknis produk, saya menelusuri masalah widget GA4 dan SQL, memetakan label fitur, mengusulkan dan menguji perbaikan, serta meninjau perilaku dashboard bersama tim.",
    approach: [
      {
        title: "Reproduksi & petakan kebutuhan",
        description:
          "Memeriksa perilaku antarmuka, kueri sumber, dan hasil yang diharapkan berdasarkan kebutuhan produk.",
      },
      {
        title: "Telusuri sistem",
        description:
          "Menelusuri konfigurasi sumber data, perilaku kueri, dan kesalahan validasi pada aplikasi.",
      },
      {
        title: "Validasi & berkolaborasi",
        description:
          "Meninjau hasil pengujian lokal dan perilaku dashboard bersama tim, termasuk temuan CI dan keamanan.",
      },
    ],
    outcome:
      "Aturan pemetaan sumber, perbaikan kueri dan dashboard, peningkatan yang diuji secara lokal, serta catatan investigasi mendukung konfigurasi analitik yang lebih konsisten.",
    limitations:
      "Setiap perubahan memiliki tahap implementasi dan pengujian yang berbeda. Status rilis produksi dan kepemilikan modul belum dikonfirmasi; produk serta infrastrukturnya merupakan hasil kerja tim.",
  },
  "ai-insight-builder": {
    category: "Pengembangan Produk AI / Alur Analitik",
    status: "Prototipe internal · dalam pengembangan",
    summary: "Dari pertanyaan analitik menuju alur kerja yang dapat ditinjau.",
    description:
      "Berkontribusi pada ruang kerja berbantuan AI yang menyusun tugas analisis dari pemahaman bisnis hingga pembuatan dashboard. Prototipe lokal mencakup tahapan kerja, bukti kueri, penyimpanan progres, serta peninjauan, penyuntingan, persetujuan, dan percobaan ulang oleh pengguna.",
    problem:
      "Jawaban AI yang terbuka membutuhkan konteks, bukti sumber, dan tahapan yang dapat ditinjau sebelum digunakan untuk mendukung keputusan analitik.",
    contribution:
      "Sebagai Project Manager Intern dan kontributor fitur AI, saya mengiterasi pengalaman bertahap, mengerjakan peningkatan alur lokal, serta meninjau perilaku yang diuji dan skenario kegagalan dalam repositori produk bersama.",
    approach: [
      {
        title: "Susun tahapan analisis",
        description:
          "Menyusun pertanyaan bisnis, eksplorasi sumber, profiling, KPI, analisis, interpretasi, perencanaan, dan draf dashboard.",
      },
      {
        title: "Buat pekerjaan dapat ditinjau",
        description:
          "Mengerjakan penanganan bukti, penyimpanan draf, serta perilaku penyuntingan, percobaan ulang, dan persetujuan.",
      },
      {
        title: "Uji batasan integrasi",
        description:
          "Meninjau hasil antarmuka dan backend lokal serta mengidentifikasi kebutuhan integrasi provider dan sumber data yang belum selesai.",
      },
    ],
    outcome:
      "Ruang kerja bertahap yang dikembangkan secara lokal, dengan tugas analisis yang dapat ditinjau dan catatan pengujian. Proses terstruktur membantu pemeriksaan dan penyempurnaan draf.",
    limitations:
      "Integrasi langsung dengan provider dan sumber data, deployment produksi, serta kualitas model belum terverifikasi. Ilustrasi tidak memanggil provider AI atau mengakses data internal.",
  },
  forsight: {
    category: "Aplikasi Web / NLP Terapan",
    status: "Pengembangan saat magang · rilis belum dikonfirmasi",
    summary: "Membantu memahami informasi dari media publik.",
    description:
      "Selama magang di Perhutani, saya mengerjakan Forsight, sistem pemantauan konten media digital dan analisis sentimen publik. Proyek ini menghubungkan pengembangan aplikasi web dengan kebutuhan analisis informasi.",
    problem:
      "Pemberitaan dan opini publik dari berbagai sumber digital sulit dikumpulkan dan ditinjau secara manual.",
    contribution:
      "Sebagai IT Infrastructure & Digital Systems Intern, saya berkontribusi dalam pengembangan sistem pemantauan media dan analisis sentimen. Kepemilikan modul serta pembagian kerja tim secara rinci belum terdokumentasi.",
    approach: [
      {
        title: "Pahami kebutuhan pemantauan",
        description:
          "Mempelajari bagaimana pengumpulan pemberitaan dapat membantu pemangku kepentingan komunikasi.",
      },
      {
        title: "Kembangkan alur aplikasi",
        description:
          "Mengerjakan pengorganisasian pemantauan media digital dan analisis sentimen dalam aplikasi web.",
      },
      {
        title: "Tinjau hasil fungsional",
        description:
          "Mengeksplorasi fungsi pemantauan; rincian pengujian dan catatan produksi masih perlu dikumpulkan.",
      },
    ],
    outcome:
      "Pengembangan Forsight tercatat dalam pengalaman magang saya. Sistem dirancang untuk mendukung peninjauan pemberitaan dan opini publik yang lebih terstruktur.",
    limitations:
      "Framework, database, implementasi NLP, status deployment, dan dampak terukur belum dikonfirmasi. Tidak ada antarmuka atau data internal perusahaan yang direproduksi.",
  },
  "news-portal-websites": {
    category: "Pengembangan Web / Platform Konten",
    status: "Pengembangan saat magang · status situs belum dikonfirmasi",
    summary: "Mengembangkan situs untuk akses informasi digital.",
    description:
      "Berkontribusi dalam pengembangan kumpulan 35 portal berita selama magang di Perhutani, untuk mendukung distribusi konten digital dan kehadiran daring.",
    problem:
      "Publikasi informasi di banyak situs membutuhkan struktur halaman yang terorganisasi dan alur konten yang dapat digunakan berulang.",
    contribution:
      "Berkontribusi pada pengembangan portal sebagai IT Infrastructure & Digital Systems Intern. Tim yang lebih luas menangani strategi dan operasional konten; saya tidak mengklaim seluruh situs dibangun sendiri.",
    approach: [
      {
        title: "Pahami kebutuhan konten",
        description:
          "Menyelaraskan pekerjaan situs dengan kebutuhan distribusi informasi digital.",
      },
      {
        title: "Kembangkan portal berita",
        description: "Berkontribusi pada implementasi kumpulan portal berita.",
      },
      {
        title: "Dokumentasikan kumpulan situs",
        description:
          "Daftar situs dan rincian kontribusi per situs masih membutuhkan dokumentasi pendukung.",
      },
    ],
    outcome:
      "CV magang saya mencatat kontribusi pada 35 portal berita. Jumlah tersebut menjelaskan cakupan situs yang dikerjakan, bukan peningkatan traffic, SEO, atau pendapatan.",
    limitations:
      "Framework, fitur CMS, hosting, kontribusi per situs, dan ketersediaan situs saat ini belum dikonfirmasi. URL publik serta screenshot yang disetujui belum diberikan.",
  },
  "youtube-sentiment-analysis": {
    category: "Python / NLP / Analisis Data",
    status: "Analisis akademik",
    summary: "Pendekatan berbasis aturan yang transparan untuk sentimen teks.",
    description:
      "Mengumpulkan komentar YouTube publik melalui YouTube Data API dan menerapkan prapemrosesan bahasa Indonesia serta penilaian leksikon InSet untuk mengeksplorasi sentimen audiens.",
    problem:
      "Kumpulan komentar bebas sulit ditafsirkan secara manual. Alur pemrosesan teks yang transparan membantu eksplorasi polaritas dan tema.",
    contribution:
      "Mengimplementasikan pengumpulan komentar, prapemrosesan, penilaian polaritas, dan interpretasi dalam proyek akademik. Pembagian kontribusi individu atau tim belum terdokumentasi.",
    approach: [
      {
        title: "Kumpulkan komentar",
        description:
          "Menggunakan YouTube Data API untuk memperoleh teks komentar bagi analisis.",
      },
      {
        title: "Normalisasi teks",
        description:
          "Menerapkan case folding, normalisasi kata tidak baku, dan penghapusan stopword.",
      },
      {
        title: "Nilai & tafsirkan",
        description:
          "Menerapkan bobot kata positif dan negatif InSet lalu merangkum pola sentimen.",
      },
    ],
    outcome:
      "Alur analisis sentimen akademik dan interpretasi eksploratif yang menunjukkan praktik pemrosesan teks dengan Python.",
    limitations:
      "Ukuran korpus, hasil akhir, dan notebook publik belum tersedia. Metode leksikon memiliki keterbatasan konteks dan sarkasme; tidak ada klaim akurasi benchmark.",
  },
  "customer-churn-prediction": {
    category: "Machine Learning / Klasifikasi",
    status: "Evaluasi model akademik",
    summary: "Dari data telekomunikasi menuju klasifikasi risiko churn.",
    description:
      "Menerapkan alur machine learning menyeluruh pada data churn pelanggan telekomunikasi: eksplorasi, prapemrosesan, penanganan ketidakseimbangan kelas, perbandingan model, dan evaluasi.",
    problem:
      "Ketidakseimbangan kelas dan beragam fitur pelanggan membuat klasifikasi churn perlu dievaluasi secara cermat.",
    contribution:
      "Mengerjakan eksplorasi data, encoding dan scaling, penanganan ketidakseimbangan, serta perbandingan pelatihan dan evaluasi model dalam konteks akademik. Rincian kolaborasi belum dikonfirmasi.",
    approach: [
      {
        title: "Eksplorasi & persiapan",
        description:
          "Memeriksa pola churn dan menyiapkan fitur kategorikal serta numerik.",
      },
      {
        title: "Latih & bandingkan",
        description:
          "Menggunakan SMOTE dan membandingkan Logistic Regression, KNN, Decision Tree, Random Forest, SVC, serta XGBoost.",
      },
      {
        title: "Evaluasi prediksi",
        description:
          "Membandingkan performa klasifikasi dan perilaku validasi silang dalam eksperimen akademik.",
      },
    ],
    outcome:
      "Alur evaluasi model komparatif dan laporan atau presentasi akademik. Pekerjaan mengembangkan pengalaman dalam persiapan data dan perbandingan classifier.",
    limitations:
      "Akurasi akhir, pembagian data, dan pengendalian kebocoran data perlu diverifikasi dari notebook asli. Tidak ada klaim skor, layanan produksi, atau penurunan churn di dunia nyata.",
  },
  "web-analytics": {
    category: "Analitik Produk / Pengembangan Dashboard",
    status: "Dikembangkan & diuji · cakupan terbatas",
    summary: "Memahami bagaimana sebuah produk digunakan.",
    description:
      "Berkontribusi pada tampilan pemantauan mingguan yang menggabungkan akses produk, event pengguna, dan indikator GA4 terpilih. Pekerjaan mencakup eksplorasi sumber, definisi KPI, kueri, widget, serta dokumentasi keterbatasan pemetaan dan cakupan.",
    problem:
      "Tim produk membutuhkan cara yang andal untuk meninjau adopsi, login, dan penggunaan fitur tanpa menggabungkan sumber secara manual.",
    contribution:
      "Sebagai Project Manager Intern dengan kontribusi dashboard langsung, saya menganalisis skema sumber, menyusun KPI mingguan, membuat dan meninjau kueri, menguji filter dan visualisasi, serta menyelidiki pemetaan fitur GA4.",
    approach: [
      {
        title: "Tentukan pertanyaan & KPI",
        description:
          "Mengidentifikasi pertanyaan mingguan tentang aktivitas pengguna, frekuensi login, dan adopsi.",
      },
      {
        title: "Profilkan & validasi sumber",
        description:
          "Meninjau definisi PostgreSQL dan GA4, keterbatasan pemetaan, dan cakupan snapshot.",
      },
      {
        title: "Rancang & uji tampilan",
        description:
          "Menyiapkan dan memvalidasi tampilan aktivitas, login, serta penggunaan berdasarkan data yang dapat diakses.",
      },
    ],
    outcome:
      "Konfigurasi kueri dan dashboard, tampilan laporan aktivitas, serta dokumentasi keterbatasan sumber membantu peninjauan penggunaan internal yang terstruktur.",
    limitations:
      "Cakupan seluruh rute, pemetaan identitas lintas sumber, dan rilis publik belum dikonfirmasi. Jumlah aktivitas internal serta data pengguna tidak dipublikasikan.",
  },
  "mona-hi": {
    category: "Analitik Produk AI / Dashboard",
    status: "HI dikembangkan · adaptasi Prime berlangsung",
    summary: "Mempermudah pemahaman performa chatbot.",
    description:
      "Mengerjakan pemantauan mingguan MONA HI yang mencakup traffic kanal, pengguna aktif dan kembali, aktivitas dialog, serta pengamatan retensi. Mengadaptasi kueri untuk MONA Prime dengan hasil yang tetap terikat pada rentang tanggal pengamatan.",
    problem:
      "Tim chatbot membutuhkan pelaporan yang konsisten tentang interaksi, distribusi kanal, engagement, dan perilaku dialog.",
    contribution:
      "Membuat dan merevisi pipeline MongoDB, membatasi filter bot dan tanggal, memeriksa jumlah kanal dan cohort, serta mendukung adaptasi dashboard Prime sebagai Project Manager Intern dan kontributor analitik.",
    approach: [
      {
        title: "Tentukan cakupan laporan",
        description:
          "Memilih bot, periode, KPI pengguna dan percakapan, serta pembagian kanal.",
      },
      {
        title: "Agregasi & validasi",
        description:
          "Membuat agregasi MongoDB untuk perspektif kanal, dialog, pengguna, dan retensi.",
      },
      {
        title: "Bandingkan tampilan laporan",
        description:
          "Menyiapkan widget pemantauan dan memeriksa adaptasi kueri Prime serta konsistensinya.",
      },
    ],
    outcome:
      "Kueri analisis mingguan, visualisasi kanal dan dialog, wawasan pelaporan, serta adaptasi filter Prime. Monitoring HI dikembangkan dan digunakan sebagai referensi; adaptasi Prime masih berlangsung.",
    limitations:
      "Status rilis berbeda per fitur. Definisi waktu respons dan error rate bergantung pada field yang tersedia; retensi yang diamati bukan perkiraan masa depan. Angka operasional privat tidak dipublikasikan.",
  },
  "fire-prediction-hdbms": {
    category: "IoT / Machine Learning / Pemilihan Model Dinamis",
    status: "Prototipe riset · evaluasi model",
    summary:
      "Dari pembacaan multi-sensor menuju prediksi risiko kebakaran dinamis.",
    description:
      "Mengembangkan sistem prediksi kebakaran real-time dengan menggabungkan data sensor asap, suhu, dan kelembapan dengan machine learning. Data dikirim ke ThingSpeak untuk pemantauan serta analisis di cloud. Pendekatan Hybrid Dynamic Best Model Selection (HDBMS) memilih model yang sesuai secara dinamis dari beberapa classifier yang dievaluasi.",
    problem:
      "Prediksi risiko kebakaran dari banyak sensor membutuhkan perbandingan perilaku model serta pengujian terhadap gangguan pembacaan yang dapat muncul dalam kondisi sensor nyata.",
    contribution:
      "Mengintegrasikan data multi-sensor IoT dengan alur monitoring cloud dan mengerjakan prapemrosesan, pemilihan fitur, tuning hyperparameter, perbandingan model, serta pengujian ketahanan. Komposisi tim dan kepemilikan modul individu belum diberikan.",
    approach: [
      {
        title: "Hubungkan sensor ke cloud",
        description:
          "Mengirim pembacaan asap, suhu, dan kelembapan ke ThingSpeak untuk monitoring dan analisis real-time.",
      },
      {
        title: "Siapkan data & bandingkan model",
        description:
          "Melakukan prapemrosesan, pemilihan fitur, dan tuning hyperparameter. Mengevaluasi Random Forest, Logistic Regression, Support Vector Classifier, Decision Tree, dan Gaussian Naive Bayes.",
      },
      {
        title: "Pilih dinamis & uji ketahanan",
        description:
          "Menerapkan HDBMS untuk pemilihan model dinamis dan menambahkan Gaussian noise untuk menguji ketahanan terhadap simulasi kondisi sensor nyata.",
      },
    ],
    outcome:
      "Alur prediksi kebakaran dari sensor ke cloud dengan evaluasi komparatif classifier, pemilihan dinamis melalui HDBMS, serta eksperimen ketahanan menggunakan Gaussian noise.",
    limitations:
      "Skor evaluasi akhir, ukuran dataset, komponen sensor, source code, dan gambar proyek asli belum diberikan. Tidak ada klaim angka akurasi, deployment lapangan, atau sertifikasi keselamatan kebakaran.",
  },
  "voice-of-customer": {
    category: "Dukungan Analitik Kolaboratif",
    status: "Dukungan kolaboratif · cakupan terbatas",
    summary: "Mengubah umpan balik menjadi tema yang dapat dipahami.",
    description:
      "Membantu rekan tim dalam interpretasi sentimen dan penyusunan wawasan dari umpan balik Voice of Customer. Studi ini menjelaskan dukungan analitik dalam pekerjaan tim.",
    problem:
      "Umpan balik pelanggan yang tidak terstruktur membutuhkan interpretasi kontekstual yang hati-hati sebelum digunakan untuk keputusan produk.",
    contribution:
      "Membantu rekan dengan analisis sentimen dan perumusan wawasan. Implementasi sistem inti serta kepemilikan data tetap pada tim.",
    approach: [
      {
        title: "Pahami konteks",
        description:
          "Memperjelas kategori dan jenis pertanyaan dalam umpan balik.",
      },
      {
        title: "Tinjau tema",
        description: "Membantu menafsirkan pola positif, netral, dan negatif.",
      },
      {
        title: "Rumuskan wawasan",
        description:
          "Mendukung ringkasan untuk pemahaman produk tanpa menampilkan data pelanggan.",
      },
    ],
    outcome:
      "Bantuan analitik dan konsep wawasan dalam pekerjaan peninjauan umpan balik kolaboratif.",
    limitations:
      "Deliverable akhir serta lingkup implementasi belum terdokumentasi secara independen. Tidak ada klaim model NLP produksi, kepemilikan sistem individu, atau akurasi terukur.",
  },
  "autonomous-arduino-robot": {
    category: "Embedded Software / Robotika",
    status: "Prototipe akademik · dibuat & diuji",
    summary: "Dari pembacaan sensor menuju gerakan otomatis.",
    description:
      "Membuat prototipe mobil robot Arduino Uno menggunakan sensor ultrasonik, motor driver, dan dua motor DC. Memprogram gerakan maju, berbelok, serta mundur berdasarkan jarak rintangan.",
    problem:
      "Robot bergerak membutuhkan umpan balik sensor tepat waktu dan keputusan motor yang dapat diprediksi untuk menghindari rintangan.",
    contribution:
      "Mengerjakan desain rangkaian, integrasi sensor dan motor, logika kontrol Arduino, pengujian fungsional, serta debugging dalam proyek akademik.",
    approach: [
      {
        title: "Hubungkan perangkat keras",
        description: "Merangkai Arduino, sensor, driver, dan motor.",
      },
      {
        title: "Program keputusan gerak",
        description:
          "Menggunakan pembacaan jarak untuk mengontrol gerak maju, berbelok, dan mundur.",
      },
      {
        title: "Uji perilaku",
        description:
          "Memeriksa respons sensor dan motor saat posisi rintangan berubah.",
      },
    ],
    outcome:
      "Prototipe mobil robot penghindar rintangan yang berfungsi, menunjukkan integrasi software dan hardware.",
    limitations:
      "Kode, skema, serta media asli belum diberikan. Tidak ada klaim tingkat keberhasilan navigasi, SLAM, atau computer vision.",
  },
  "house-price-prediction": {
    category: "Machine Learning / Regresi",
    status: "Perbandingan model akademik",
    summary: "Membandingkan model regresi melalui kesalahannya.",
    description:
      "Mengeksplorasi data perumahan, menangani nilai kosong, melakukan rekayasa dan encoding fitur, serta membandingkan model regresi menggunakan metrik kesalahan dan validasi silang.",
    problem:
      "Harga properti bergantung pada banyak fitur numerik dan kategorikal yang membutuhkan persiapan dan evaluasi cermat.",
    contribution:
      "Mengerjakan eksplorasi data, prapemrosesan, pelatihan model, dan evaluasi dalam proyek machine learning akademik.",
    approach: [
      {
        title: "Eksplorasi & prapemrosesan",
        description:
          "Memeriksa fitur perumahan, nilai kosong, dan transformasi.",
      },
      {
        title: "Latih model pembanding",
        description:
          "Membandingkan model regresi linear, pohon keputusan, dan ensemble.",
      },
      {
        title: "Evaluasi & tuning",
        description:
          "Menggunakan MAE, RMSE, dan R² dengan validasi silang serta tuning hyperparameter.",
      },
    ],
    outcome:
      "Alur regresi akademik yang membandingkan Linear Regression, Decision Tree, Random Forest, dan Gradient Boosting.",
    limitations:
      "Skor akhir, peringkat model, versi dataset, dan notebook asli belum tersedia. Tidak ada klaim layanan prediksi yang telah dipublikasikan.",
  },
  "cloud-infrastructure-labs": {
    category: "Cloud / Dasar Infrastruktur",
    status: "Praktik pembelajaran terpandu",
    summary: "Mempelajari infrastruktur di balik sistem software.",
    description:
      "Berlatih menyediakan virtual machine, mengatur firewall dan jaringan cloud, serta menyiapkan load balancing melalui lab Google Cloud terpandu.",
    problem:
      "Pemahaman dasar komputasi dan jaringan membantu menjelaskan bagaimana software dihosting dan diakses.",
    contribution:
      "Mengikuti latihan terpandu dengan Cloud Shell dan gcloud CLI, lalu meninjau perilaku resource yang dikonfigurasi.",
    approach: [
      {
        title: "Siapkan resource komputasi",
        description:
          "Berlatih dengan alur virtual machine dan resource komputasi.",
      },
      {
        title: "Konfigurasikan jaringan",
        description:
          "Mengerjakan firewall, jaringan cloud, serta network dan application load balancing.",
      },
      {
        title: "Periksa perilaku layanan",
        description:
          "Meninjau hasil lab dan konsep ketersediaan serta penyajian aplikasi.",
      },
    ],
    outcome:
      "Latihan lab dan catatan pembelajaran yang mengembangkan pemahaman praktis tentang alat infrastruktur cloud.",
    limitations:
      "Ini adalah pembelajaran terpandu, bukan pekerjaan DevOps profesional atau operasional produksi. Tidak ada klaim deployment perusahaan atau sertifikasi cloud profesional.",
  },
  "esp32-smart-door-lock": {
    category: "Embedded Software / IoT",
    status: "Prototipe akademik · pengujian fungsional",
    summary: "Mengubah logika embedded menjadi interaksi fisik.",
    description:
      "Merancang dan menguji prototipe kunci pintu berbasis ESP32 yang mengintegrasikan input sensor, aktuator, dan logika kontrol embedded.",
    problem:
      "Prototipe akses fisik membutuhkan koordinasi yang dapat diprediksi antara input dan mekanisme kunci.",
    contribution:
      "Mengerjakan mekanisme kontrol, integrasi software dan hardware, serta pemeriksaan fungsional sebagaimana tercatat dalam proyek akademik saya.",
    approach: [
      {
        title: "Tentukan interaksi",
        description: "Menetapkan perilaku dari sensor menuju aktuator.",
      },
      {
        title: "Integrasikan prototipe",
        description:
          "Menghubungkan logika kontrol ESP32 dengan sensor dan aktuator.",
      },
      {
        title: "Periksa kondisi sistem",
        description: "Menguji respons sistem dan perilaku kunci.",
      },
    ],
    outcome:
      "Prototipe smart door lock akademik yang menunjukkan integrasi software dan hardware.",
    limitations:
      "Komponen, protokol, dan kondisi pengujian masih memerlukan dokumentasi. Tidak ada klaim RFID, biometrik, kontrol cloud, keamanan tersertifikasi, atau deployment lapangan.",
  },
  "java-to-do-app": {
    category: "Java / Aplikasi Desktop",
    status: "Aplikasi akademik",
    summary: "Berlatih membangun software interaktif melalui pengelola tugas.",
    description:
      "Membuat GUI desktop Java untuk menambah tugas, menghapus tugas yang selesai, dan membersihkan daftar. Menggunakan metode untuk memisahkan logika tugas dan interaksi antarmuka.",
    problem:
      "Aplikasi desktop sederhana membutuhkan perubahan state yang jelas dan interaksi tugas yang mudah dipahami.",
    contribution:
      "Menulis interaksi GUI dan logika pengelolaan tugas dalam proyek Java akademik. Pembagian kontribusi individu atau tim belum sepenuhnya terdokumentasi.",
    approach: [
      {
        title: "Tentukan interaksi",
        description: "Menyiapkan input tugas dan daftar yang mudah dibaca.",
      },
      {
        title: "Implementasikan perubahan state",
        description:
          "Menambahkan pembuatan tugas, penyelesaian atau penghapusan, serta aksi membersihkan daftar.",
      },
      {
        title: "Uji alur tugas",
        description:
          "Memeriksa perilaku yang diharapkan dalam interaksi GUI sederhana.",
      },
    ],
    outcome:
      "Aplikasi daftar tugas desktop akademik yang berfungsi dan menunjukkan dasar pemrograman interaktif.",
    limitations:
      "Source dan screenshot belum diberikan. Penyimpanan permanen, sinkronisasi cloud, dan distribusi produksi belum dikonfirmasi.",
  },
};
