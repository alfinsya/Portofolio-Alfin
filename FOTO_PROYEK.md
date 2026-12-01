# Panduan Foto Proyek

Saat ini **belum ada file foto/screenshot proyek asli**. Visual yang tampil dibuat dari HTML/SVG dan kontrol interaktif, sehingga tidak ada file JPG/PNG lama yang perlu diganti.

## Cara memasukkan foto asli

1. Simpan gambar di folder `public/images/projects/`.
2. Gunakan nama file sesuai tabel di bawah. Format utama `.png`; `.jpg`, `.jpeg`, dan `.webp` juga didukung dengan nama dasar yang sama. Jika ada beberapa format sekaligus, urutannya PNG → JPG → JPEG → WebP.
3. Refresh halaman. Dalam preview lokal (`npm run dev`), gambar yang ditemukan otomatis menggantikan demo di kartu dan detail proyek. Tidak perlu mengedit komponen.
4. Untuk situs yang sudah dipublikasikan, lakukan build dan publikasi ulang setelah menambahkan/mengganti file.

Mengganti isi file dengan nama sama menghasilkan URL gambar versi baru, sehingga cache gambar lama tidak terus digunakan. Jika file belum ada, demo ilustratif tetap tampil. Jangan membuat file kosong karena file tersebut dianggap sebagai gambar yang tersedia.

Gunakan screenshot/foto yang memang boleh dipublikasikan. Untuk proyek perusahaan, samarkan data sensitif terlebih dahulu. Rekomendasi lebar gambar 1600–2400 px; rasio landscape sekitar 16:10 cocok untuk kartu. Rasio lain tetap ditampilkan utuh dengan `object-fit: contain`. Satu gambar utama dipakai untuk kartu dan detail proyek. Proyek pendukung memakai daftar ringkas di beranda, dan gambarnya terlihat di halaman detail.

| Proyek                                                                           | Nama file utama di `public/images/projects/` |
| -------------------------------------------------------------------------------- | -------------------------------------------- |
| Netmonk Web Analytics — Feature Development & Data Integration                   | `web-analytics-engineering.png`              |
| AI Insight Builder — Structured Data Analysis Workflow                           | `ai-insight-builder.png`                     |
| Forsight — Media Monitoring & Sentiment Analysis System                          | `forsight.png`                               |
| News Portal Website Development — Perhutani                                      | `news-portal-websites.png`                   |
| Lexicon-Based Sentiment Analysis of YouTube Comments                             | `youtube-sentiment-analysis.png`             |
| Telecom Customer Churn Prediction with Machine Learning                          | `customer-churn-prediction.png`              |
| Web Analytics User Activity & Product Monitoring Dashboard                       | `web-analytics.png`                          |
| MONA HI & MONA Prime Chatbot Performance Monitoring                              | `mona-hi.png`                                |
| Real-Time Fire Prediction System Using IoT and Machine Learning (HDBMS Approach) | `fire-prediction-hdbms.png`                  |
| Voice of Customer & Sentiment Analysis — Analytical Support                      | `voice-of-customer.png`                      |
| Autonomous Obstacle-Avoiding Robot Car Using Arduino                             | `autonomous-arduino-robot.png`               |
| House Price Prediction Using Machine Learning                                    | `house-price-prediction.png`                 |
| Cloud Computing & Infrastructure Deployment Labs                                 | `cloud-infrastructure-labs.png`              |
| Smart Door Lock Based on ESP32                                                   | `esp32-smart-door-lock.png`                  |
| Java GUI To-Do List Application                                                  | `java-to-do-app.png`                         |

## Lokasi implementasi

- `src/lib/project-images.ts`: mencari file yang benar-benar ada dan menentukan versi URL gambar.
- `src/data/projects.ts`: isi proyek; link screenshot khusus juga bisa diatur melalui field `screenshot` jika diperlukan.
- `src/components/visuals/project-visual.tsx`: menampilkan gambar asli jika ada, atau demo ilustratif jika belum ada.

Foto profil berbeda: Hero dan About langsung membaca `fp alfin.png` di folder utama proyek. Mengganti file itu memperbarui kedua foto profil.
