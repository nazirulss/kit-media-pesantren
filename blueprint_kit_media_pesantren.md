# Blueprint Aplikasi: Kit Media Pesantren (RMI PCNU Demak)

Dokumen ini merupakan rancangan teknis dan fungsional (*Product & Engineering Blueprint*) untuk membangun aplikasi web/PWA **Kit Media Pesantren**. Aplikasi ini menggabungkan **7 Slide Presentasi Kopdar** dan **AI Prompt Studio Interaktif** ke dalam satu alur kerja (*end-to-end workflow*) yang siap digunakan saat Google Meet maupun sebagai *toolkit* harian tim media pesantren pasca-kopdar.

---

## 1. Informasi Umum & Identitas Proyek

* **Nama Aplikasi:** Kit Media Pesantren — RMI PCNU Demak
* **Konteks Acara:** Tindak Lanjut Halaqah Media Pesantren (PP. Futuhiyyah Mranggen)
* **Target Pengguna:**
  1. **Koordinator / Presenter:** Untuk memaparkan 7 slide materi dan melakukan *live demo* AI saat Kopdar Online (Google Meet).
  2. **Pengelola Media Pesantren (50 Peserta):** Untuk meracik ide konten, *caption*, naskah video, dan menyetor tantangan mingguan melalui HP/Laptop.
* **Bentuk Aplikasi:** Responsive Web App & PWA (*Progressive Web App*) — dapat diakses tanpa *login* dan disimpan ke layar utama (*Add to Home Screen*) ponsel santri.
* **Identitas Visual & Desain:**
  * **Gaya Desain:** *Clean Professional*, *high whitespace*, kartu bergaya modern dengan aksen lembut.
  * **Palet Warna:**
    * Primary (Emerald Green): `#1B6B44`
    * Secondary / Accent (Warm Gold): `#D4A017`
    * Background: `#F8FAFC` (Slate 50) & `#FFFFFF`
    * Text Primary: `#0F172A` (Slate 900)

---

## 2. Tech Stack & Arsitektur Teknis

* **Framework Frontend:** React (Vite) atau Next.js (App Router)
* **Styling:** Tailwind CSS
* **Ikonografi:** Lucide React (`lucide-react`)
* **Penyimpanan Data Lokal:** `localStorage` (untuk menyimpan progres *checklist* Tantangan RTL dan profil singkat pesantren pengguna tanpa memerlukan *backend/database* eksternal)
* **Integrasi Eksternal (Deep Link / URL Redirect):**
  * Salin teks otomatis via `navigator.clipboard.writeText()`
  * Pintasan tab baru menuju `https://gemini.google.com/app` dan `https://chatgpt.com/`

---

## 3. Alur Kerja Aplikasi (End-to-End Workflow)

### A. Alur Presenter (Saat Google Meet)
1. **Presentasi Materi (Slide 1–5):** Presenter melakukan *share screen* langsung dari menu **Presentasi (7 Slide)** menggunakan mode layar penuh (*Fullscreen*).
2. **Transisi Live Demo (Slide 6):** Di dalam Slide 6, terdapat tombol aksi **"Mulai Live Demo Prompt"** yang langsung mengarahkan tampilan ke modul **AI Prompt Studio**.
3. **Demonstrasi Praktis:** Presenter mengisi variabel topik secara *live*, menyalin hasil prompt otomatis, dan menjalankannya di Gemini/ChatGPT.
4. **Penutupan & RTL (Slide 7):** Presenter membagikan tautan aplikasi ke kolom chat Meet dan Grup WA agar peserta langsung membuka modul **Tantangan Pekan Ini (RTL)**.

### B. Alur Pengguna / Tim Media Pesantren (Pasca-Kopdar)
```text
[1. Pelajari Materi] ──► [2. Pilih Pilar Konten] ──► [3. Racik Prompt AI] ──► [4. Produksi Canva/CapCut] ──► [5. Setor Tantangan RTL]
   (7 Slide Ringkas)       (4 Pilar Rutin)           (Isi Form Variabel)        (Eksekusi di HP)             (Kirim Link ke Grup WA)
```

---

## 4. Spesifikasi Fitur & Modul Utama (4 Tab Navigasi)

### Modul 1: Deck Presentasi Interaktif (`Presentasi 7 Slide`)
Menampilkan 7 slide materi terstruktur dengan navigasi tombol (`Sebelumnya` / `Selanjutnya`), dukungan tombol panah keyboard (`ArrowLeft` / `ArrowRight`), serta mode layar penuh (`Fullscreen`).

* **Slide 1 — Judul & Sambutan:**
  * Judul: *Konsolidasi & Strategi Konten Media Pesantren*
  * Subjudul: *Tindak Lanjut Halaqah Media Pesantren (PP. Futuhiyyah Mranggen) — RMI PCNU Demak*
* **Slide 2 — Potret Kondisi Kita Saat Ini ($N=35$):**
  * Platform Aktif: **100%** Instagram, **74,3%** TikTok, **68,6%** Facebook, **62,9%** YouTube, **17,1%** Website/Blog.
  * Struktur Tim: **71,4%** tim berisi 1–3 orang; **42,9%** merangkap Pengurus Pondok.
  * Konsistensi: **62,9%** unggah insidental (acara besar), **31,4%** rutin mingguan/harian.
* **Slide 3 — Kendala Utama yang Kita Hadapi Bersama:**
  * **74,3%:** Keterbatasan alat/perangkat & kurangnya SDM (rangkap tugas).
  * **51,4%:** Skill teknis masih dasar & kekurangan ide konten rutin.
  * **45,7%:** Regenerasi tim macet saat santri lulus/boyong.
  * **20,0%:** Kurangnya dukungan kebijakan pengurus.
* **Slide 4 — Modal Kekuatan Kita (Tools & AI):**
  * **94,3%** sudah menguasai **Canva** dan **CapCut / VN / InShot**.
  * **91,4%** sudah memanfaatkan **AI** (ChatGPT **71,4%**, Gemini **40,0%**, Meta AI **31,4%**).
* **Slide 5 — 4 Pilar Konten Rutin Tanpa Menunggu Event Besar:**
  1. *Dawuh & Kutipan Kitab* (Desain template tetap di Canva).
  2. *Keseharian Santri / Day in the Life* (Video vertikal pendek 15–30 detik).
  3. *Edukasi Ringan & Amaliyah NU* (Tanya-jawab fikih praktis & tradisi pesantren).
  4. *Cuplikan Pengajian / Bahtsul Masail* (Potongan *highlight* 30–60 detik).
* **Slide 6 — Live Demo: AI Sebagai Asisten Tim Media Ramping:**
  * Menampilkan ringkasan alur *Input Catatan/Ide $\rightarrow$ Output Prompt AI $\rightarrow$ Multi-Konten*.
  * **Tombol Khusus:** `Buka AI Prompt Studio (Live Demo) →` untuk berpindah otomatis ke Modul 2.
* **Slide 7 — Rencana Tindak Lanjut (RTL) & Tantangan Pekan Ini:**
  * Wajib publikasi minimal **1 konten rutin** (di luar acara besar) selama 1 pekan ke depan.
  * Bagikan tautan postingan di Grup WA RMI PCNU Demak untuk saling dukung (*engagement*).
  * **Tombol Khusus:** `Mulai Checklist Tantangan →` untuk berpindah ke Modul 4.

---

### Modul 2: AI Prompt Studio (`Interactive Prompt Builder`)
Mengubah template prompt menjadi antarmuka berbasis formulir sehingga pengelola media pemula cukup mengisi variabel singkat dan melihat hasil prompt secara *real-time*.

#### 1. Generator Kalender Konten 7 Hari
* **Input Variabel:**
  * `namaPesantren` (Teks, default: *"Pondok Pesantren kami"*)
  * `platformUtama` (Dropdown: `Instagram & TikTok`, `Instagram`, `TikTok`, `Facebook`)
  * `jumlahTim` (Dropdown: `1 Orang (Solo)`, `2-3 Orang (Tim Ramping)`, `4+ Orang`)
  * `karakterPondok` (Dropdown: `Salaf / Kajian Kitab`, `Tahfidzul Qur'an`, `Pesantren Modern / Sekolah`, `Kombinasi Salaf & Formal`)
* **Template Output Real-Time:**
  > Saya adalah pengelola media sosial [namaPesantren] di Demak dengan tim kecil ([jumlahTim]) yang merangkap tugas pondok dan mengandalkan HP, Canva, serta CapCut. Fokus pesantren kami adalah [karakterPondok], dan platform utama kami adalah [platformUtama].
  >
  > Buatkan 7 ide konten rutin untuk 1 minggu (Senin sampai Minggu) yang ringan diproduksi tanpa harus menunggu acara besar, dengan nuansa santri yang hangat, sopan, dan relevan dengan nilai Ahlussunnah wal Jamaah An-Nahdliyah.
  >
  > Untuk setiap hari, tuliskan:
  > 1. Tema / Judul Konten
  > 2. Format (Reels/TikTok pendek atau Carousel/Poster Canva)
  > 3. Ide visual singkat yang bisa direkam/dibuat pakai HP

#### 2. Pembuat Hook & Caption Aswaja
* **Input Variabel:**
  * `topikKonten` (Teks, contoh: *"Adab santri menyimak kitab saat ngaji"*)
  * `pilarKonten` (Dropdown: `Dawuh & Kutipan Kitab`, `Keseharian Santri`, `Edukasi Fikih & Amaliyah NU`, `Cuplikan Pengajian`)
  * `gayaBahasa` (Dropdown: `Hangat & Akrab Khas Anak Muda Santri`, `Santun & Semi-Formal`, `Reflektif & Menyentuh Hati`)
* **Template Output Real-Time:**
  > Buatkan 3 variasi hook (kalimat pembuka 3 detik pertama) dan draf caption Instagram/TikTok untuk konten pesantren kategori "[pilarKonten]" dengan topik: "[topikKonten]".
  >
  > Gunakan gaya bahasa yang [gayaBahasa], tidak menggurui secara kaku, dan sertakan ajakan interaksi (Call to Action) di akhir caption serta 5 hashtag yang relevan dengan pesantren dan NU.

#### 3. Mesin Repurposing Materi Kajian
* **Input Variabel:**
  * `materiMentah` (Textarea untuk menempel catatan pengajian, kutipan kitab, atau transkrip singkat)
* **Template Output Real-Time:**
  > Berikut adalah catatan/kutipan pengajian atau materi dari pondok kami:
  > "[materiMentah]"
  >
  > Ubah materi di atas menjadi 3 bentuk output siap pakai:
  > 1. Teks poster kutipan untuk Canva (maksimal 25 kata, padat dan berkesan).
  > 2. Naskah narasi video pendek berdurasi sekitar 30-45 detik untuk TikTok/Reels.
  > 3. Ringkasan poin edukatif singkat untuk caption Facebook atau artikel pendek.

#### 4. Penyusun SOP & Kaderisasi Santri
* **Input Variabel:**
  * `jumlahAnggota` (Dropdown: `1 Orang`, `2 Orang`, `3 Orang`)
  * `targetUpload` (Dropdown: `2 kali seminggu`, `3 kali seminggu`, `Setiap hari`)
* **Template Output Real-Time:**
  > Bantu saya menyusun alur kerja mingguan sederhana untuk tim media pesantren beranggotakan [jumlahAnggota] yang masing-masing punya kesibukan mengaji dan tugas pondok, agar bisa konsisten mengunggah konten [targetUpload] tanpa keteteran. Sertakan juga tips praktis melibatkan santri baru sebagai kader magang agar regenerasi tim tidak macet saat pengurus senior boyong.

* **Aksi Standar di Setiap Tab Prompt:**
  * Tombol **Salin Prompt** (mengubah label menjadi *"Tersalin ✓"* selama 2 detik).
  * Tombol **Buka Gemini** (`https://gemini.google.com/app`) & **Buka ChatGPT** (`https://chatgpt.com/`).

---

### Modul 3: Bank 4 Pilar Konten (`Panduan Ide Cepat`)
Menampilkan 4 kartu panduan visual untuk membantu peserta yang bingung menentukan konten harian:
1. **Dawuh & Kutipan Kitab** — *Format:* Poster Single/Carousel Canva (Rasio 4:5). *Tips:* Gunakan 1–2 template warna tetap agar hemat waktu.
2. **Keseharian Santri (*Day in the Life*)** — *Format:* Reels/TikTok 15–30 detik. *Tips:* Rekam 3 klip pendek (3–5 detik per klip) aktivitas harian lalu gabungkan di CapCut.
3. **Edukasi Ringan & Amaliyah NU** — *Format:* Carousel Tanya-Jawab atau Video *Voice Over*. *Tips:* Angkat pertanyaan fikih sehari-hari yang sering ditanyakan masyarakat.
4. **Cuplikan Pengajian / Bahtsul Masail** — *Format:* Video Vertikal 30–60 detik dengan *subtitle* otomatis CapCut.
* **Integrasi Antar-Modul:** Setiap kartu memiliki tombol **"Buat Prompt untuk Pilar Ini"** yang otomatis memindahkan pengguna ke **Modul 2 (Tab 2)** dengan pilihan pilar sudah terisi.

---

### Modul 4: Tracker Tantangan 1 Pekan (`RTL & Setor Link WA`)
* **Checklist Progres Interaktif (Tersimpan di `localStorage`):**
  1. Memilih 1 dari 4 Pilar Konten rutin untuk pekan ini.
  2. Meracik draf ide/caption menggunakan **AI Prompt Studio**.
  3. Memproduksi visual/video di **Canva** atau **CapCut** (target waktu maksimal 30–45 menit).
  4. Mengunggah konten ke Instagram/TikTok resmi pesantren.
  5. Melaporkan tautan postingan ke Grup WA RMI PCNU Demak.
* **Generator Pesan Laporan WhatsApp:**
  * Input `Nama Pesantren` dan `Link Postingan` (IG/TikTok).
  * Tombol **"Kirim Laporan ke Grup WA"** yang otomatis membuka `https://wa.me/?text=...` berisi format pesan rapi:
    > *Assalamu'alaikum warahmatullahi wabarakatuh.*
    > Izin setor tantangan konten rutin pekan ini dari *[Nama Pesantren]*:
    > 🔗 *[Link Postingan]*
    > Mohon dukungan like & komentarnya, Kang/Mbak. Matur nuwun! 🙏

---

## 5. Struktur Direktori Proyek

```text
kit-media-pesantren/
├── public/
│   ├── manifest.json              # Konfigurasi PWA (ikon & nama aplikasi)
│   └── slides/                    # Opsional: gambar ilustrasi/grafik slide
├── src/
│   ├── data/
│   │   ├── slidesData.js          # Data teks, statistik N=35, & catatan 7 slide
│   │   └── pillarsData.js         # Data panduan 4 pilar konten rutin
│   ├── components/
│   │   ├── Header.jsx             # Judul aplikasi & navigasi 4 tab utama
│   │   ├── SlideDeck.jsx          # Pemutar 7 slide + kontrol keyboard + mode fullscreen
│   │   ├── PromptStudio.jsx       # 4 generator prompt interaktif + tombol Copy & AI
│   │   ├── ContentPillars.jsx     # Kartu 4 pilar konten + tombol pintasan ke Prompt Studio
│   │   └── RtlTracker.jsx         # Checklist 5 langkah & generator laporan WhatsApp
│   ├── App.jsx                    # State management utama & perpindahan antar-tab
│   ├── main.jsx                   # Entry point React
│   └── index.css                  # Konfigurasi Tailwind CSS
├── index.html
└── package.json
```

---

## 6. Prompt Eksekusi untuk Google Antigravity IDE

Salin dan tempelkan instruksi berikut ke **Google Antigravity** untuk memulai pembuatan kode aplikasi secara otomatis:

```text
Baca file blueprint_kit_media_pesantren.md di workspace ini, lalu bangun aplikasi web responsif lengkap menggunakan React, Tailwind CSS, dan Lucide React sesuai spesifikasi di dalam dokumen tersebut.

Pastikan hal-hal berikut terpenuhi:
1. Gunakan tema warna Emerald Green (#1B6B44), Warm Gold (#D4A017), dan latar belakang bersih (#F8FAFC) dengan tipografi yang mudah dibaca di layar HP maupun proyektor/Google Meet.
2. Buat navigasi 4 tab yang mulus antar modul: "Presentasi (7 Slide)", "AI Prompt Studio", "4 Pilar Konten", dan "Tantangan RTL".
3. Pada modul Presentasi, sertakan visualisasi bar chart sederhana berbasis CSS/Tailwind untuk menampilkan data statistik N=35 (Slide 2, 3, dan 4), dukungan tombol panah keyboard, mode Fullscreen, serta tombol shortcut dari Slide 6 menuju AI Prompt Studio dan dari Slide 7 menuju Tantangan RTL.
4. Pada modul AI Prompt Studio, pastikan pratinjau teks prompt berubah secara real-time setiap kali pengguna mengubah input formulir, dilengkapi tombol "Salin Prompt" dengan feedback visual dan tombol pintasan ke Gemini serta ChatGPT.
5. Simpan progres checklist Tantangan RTL dan nama pesantren pengguna menggunakan localStorage agar tidak hilang saat halaman di-refresh.
```