# Deploy ke cPanel tanpa Node.js

Gunakan `alfin-portfolio-cpanel.zip` untuk metode upload lalu extract.
`alfin-portfolio-deploy.zip` sebelumnya berisi source untuk hosting Node.js.

1. Buka document root domain `alfinsyawalan.jabarinfo.id` di File Manager.
2. Pindahkan isi deployment lama ke folder cadangan di luar document root domain.
3. Upload dan extract `alfin-portfolio-cpanel.zip` langsung di document root.
4. Pastikan `index.html`, `.htaccess`, `_next/`, `work/`, dan `id/` berada
   langsung di folder yang ditunjuk domain, bukan di dalam folder tambahan.
   Aktifkan **Show Hidden Files** untuk melihat `.htaccess`.
5. Buka domain lagi dan lakukan hard refresh (Ctrl+F5). Jika ada cache di panel
   hosting atau CDN, bersihkan cache itu setelah mengganti file.

Tidak perlu menjalankan npm atau Node.js di cPanel. ZIP ini sudah berisi hasil
build HTML, CSS, JavaScript, font lokal, dan gambar yang dibutuhkan situs.
Tampilan dan interaksi tetap memakai source portfolio yang sama.
Bahasa Inggris tersedia di `/`; bahasa Indonesia di `/id/`. Tombol EN/ID
memindahkan pengunjung ke halaman yang sama dalam bahasa pilihan, menyimpan
pilihan di cookie browser, serta mempertahankan tema dan bagian URL setelah `#`.

## Membuat ulang setelah mengubah konten atau foto

Jalankan di komputer pengembangan dengan Node.js >= 20.9 dan dependency terpasang:

```powershell
npm run build:cpanel
```

Hasil berada di `cpanel-dist/`. ZIP **isi** folder tersebut (termasuk `.htaccess`),
lalu ganti hasil deployment sebelumnya di hosting. Domain production untuk
metadata adalah `https://alfinsyawalan.jabarinfo.id`; jika pindah domain,
atur `NEXT_PUBLIC_SITE_URL` sebelum build. Perubahan foto proyek memerlukan
build dan upload ulang pada paket statis ini.

Build cPanel bekerja pada salinan sementara. Source dan `npm run build` untuk
server Next.js tetap tersedia. Paket upload hanya berisi hasil statis, tanpa
formulir data pribadi, source TypeScript, dependency, atau cache build.

Verifikasi paket lokal dengan `npm run test:cpanel` (memerlukan Python untuk
server file statis pengujian dan browser Playwright yang terpasang). Pengujian
ini tidak menjalankan server Next.js.
