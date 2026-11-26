# Kit Media Pesantren — RMI PCNU Demak

Aplikasi web responsif & PWA (*Progressive Web App*) untuk mendukung konsolidasi, pelatihan *live demo* AI, dan Rencana Tindak Lanjut (RTL) tim media pesantren di bawah naungan **RMI PCNU Demak**.

## Fitur Utama
1. **Presentasi (7 Slide):** Deck presentasi 16:9 dengan sidebar daftar slide (*hide/unhide*), mode Fullscreen (`F`), navigasi keyboard (`←`/`→`), *swipe* di HP, serta catatan presenter.
2. **AI Prompt Studio:** 4 generator prompt dinamis (*Kalender Konten 7 Hari*, *Hook & Caption Aswaja*, *Repurposing Materi Kajian*, *SOP & Kaderisasi*) lengkap dengan *Target Audiens*, tombol 1-klik **Salin & Buka Gemini/ChatGPT**, contoh hasil AI, dan riwayat 5 prompt terakhir.
3. **4 Pilar Konten:** Kartu panduan cepat beserta spesifikasi ukuran Canva/CapCut dan ide topik siap pakai yang langsung terhubung ke AI Prompt Studio.
4. **Tantangan Pekan Ini (RTL) & Etalase Karya:** Autentikasi akun tim pesantren (`No. WA/Kode + PIN`), checklist 5 langkah tersinkron ke Google Spreadsheet, generator laporan WhatsApp, dan **Etalase Karya Se-Demak**.
5. **Pantau RTL (Admin):** Dashboard khusus Koordinator RMI PCNU Demak dengan *auto-polling* 20 detik, filter status/kecamatan, tanda *Repost RMI*, sapa WA, dan export CSV.

## Tech Stack
- React + Vite + Tailwind CSS + Lucide React
- `vite-plugin-pwa` (Service Worker & offline cache)
- Google Spreadsheet + Google Apps Script Web App (`google-apps-script/Code.gs`)

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Deploy ke GitHub Pages
1. Buat repository baru di GitHub (misalnya `kit-media-pesantren` di `https://github.com/nazirulss`).
2. Hubungkan remote dan push ke branch `main`:
   ```bash
   git remote add origin https://github.com/nazirulss/kit-media-pesantren.git
   git push -u origin main
   ```
3. Buka **Settings → Pages** di repository GitHub, lalu pada **Source** pilih **GitHub Actions**. Workflow `.github/workflows/deploy.yml` akan otomatis mem-build dan mempublikasikan aplikasi.
