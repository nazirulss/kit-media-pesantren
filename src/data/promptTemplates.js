/**
 * 4 Template Prompt AI Dinamis untuk Modul AI Prompt Studio
 * Setiap template menghasilkan prompt real-time berdasarkan input formulir pengguna
 * dan mendukung Target Audiens serta Contoh Hasil AI.
 */

export const AUDIENCE_OPTIONS = [
  'Umum / Masyarakat',
  'Wali Santri',
  'Alumni',
  'Anak Muda / Gen Z',
];

export const promptTemplates = [
  {
    id: 'kalender-konten',
    shortTitle: 'Kalender 7 Hari',
    title: 'Generator Kalender Konten 7 Hari',
    description:
      'Susun jadwal ide konten rutin Senin–Minggu yang realistis untuk tim media ramping berbasis HP, Canva, dan CapCut.',
    fields: [
      {
        name: 'namaPesantren',
        label: 'Nama Pesantren',
        type: 'text',
        placeholder: 'Contoh: PP. Futuhiyyah Mranggen',
        defaultValue: 'Pondok Pesantren kami',
      },
      {
        name: 'platformUtama',
        label: 'Platform Utama',
        type: 'select',
        options: ['Instagram & TikTok', 'Instagram', 'TikTok', 'Facebook'],
        defaultValue: 'Instagram & TikTok',
      },
      {
        name: 'jumlahTim',
        label: 'Jumlah Tim Media',
        type: 'select',
        options: ['1 Orang (Solo)', '2-3 Orang (Tim Ramping)', '4+ Orang'],
        defaultValue: '2-3 Orang (Tim Ramping)',
      },
      {
        name: 'karakterPondok',
        label: 'Karakter / Fokus Pesantren',
        type: 'select',
        options: [
          'Salaf / Kajian Kitab',
          "Tahfidzul Qur'an",
          'Pesantren Modern / Sekolah',
          'Kombinasi Salaf & Formal',
        ],
        defaultValue: 'Salaf / Kajian Kitab',
      },
    ],
    buildPrompt: ({
      namaPesantren = 'Pondok Pesantren kami',
      platformUtama = 'Instagram & TikTok',
      jumlahTim = '2-3 Orang (Tim Ramping)',
      karakterPondok = 'Salaf / Kajian Kitab',
      targetAudiens = 'Umum / Masyarakat',
    }) => {
      const pesantren = namaPesantren.trim() || 'Pondok Pesantren kami';
      return `Saya adalah pengelola media sosial ${pesantren} di Demak dengan tim kecil (${jumlahTim}) yang merangkap tugas pondok dan mengandalkan HP, Canva, serta CapCut. Fokus pesantren kami adalah ${karakterPondok}, platform utama kami adalah ${platformUtama}, dan target audiens utama konten ini adalah ${targetAudiens}.

Buatkan 7 ide konten rutin untuk 1 minggu (Senin sampai Minggu) yang ringan diproduksi tanpa harus menunggu acara besar, dengan nuansa santri yang hangat, sopan, dan relevan dengan nilai Ahlussunnah wal Jamaah An-Nahdliyah.

Untuk setiap hari, tuliskan:
1. Tema / Judul Konten
2. Format (Reels/TikTok pendek atau Carousel/Poster Canva)
3. Ide visual singkat yang bisa direkam/dibuat pakai HP`;
    },
    sampleOutput: `Senin — Dawuh Awal Pekan: "Niat Mengaji Sebelum Subuh"
• Format: Poster Single Canva (4:5)
• Ide Visual: Foto kitab terbuka di atas meja kayu dengan kutipan singkat 2 kalimat.

Selasa — POV Keseharian Santri: "30 Detik Persiapan Ngaji Pagi"
• Format: Reels / TikTok (15–20 detik)
• Ide Visual: 3 klip pendek (langkah ke masjid, buka kitab, suasana khidmat) digabung di CapCut.

Rabu — Edukasi Ringan: "Kenapa Santri Mencium Tangan Kiai?"
• Format: Carousel Canva (4 slide)
• Ide Visual: Slide judul + penjelasan singkat adab takzim yang ramah dibaca wali santri.`,
  },
  {
    id: 'hook-caption',
    shortTitle: 'Hook & Caption',
    title: 'Pembuat Hook & Caption Aswaja',
    description:
      'Hasilkan 3 variasi kalimat pembuka (hook 3 detik pertama) dan draf caption yang hangat, sopan, dan mengundang interaksi.',
    fields: [
      {
        name: 'topikKonten',
        label: 'Topik Konten',
        type: 'text',
        placeholder: 'Contoh: Adab santri menyimak kitab saat ngaji',
        defaultValue: 'Adab santri menyimak kitab saat ngaji',
      },
      {
        name: 'pilarKonten',
        label: 'Pilar Konten',
        type: 'select',
        options: [
          'Dawuh & Kutipan Kitab',
          'Keseharian Santri',
          'Edukasi Fikih & Amaliyah NU',
          'Cuplikan Pengajian',
        ],
        defaultValue: 'Keseharian Santri',
      },
      {
        name: 'gayaBahasa',
        label: 'Gaya Bahasa',
        type: 'select',
        options: [
          'Hangat & Akrab Khas Anak Muda Santri',
          'Santun & Semi-Formal',
          'Reflektif & Menyentuh Hati',
        ],
        defaultValue: 'Hangat & Akrab Khas Anak Muda Santri',
      },
    ],
    buildPrompt: ({
      topikKonten = 'Adab santri menyimak kitab saat ngaji',
      pilarKonten = 'Keseharian Santri',
      gayaBahasa = 'Hangat & Akrab Khas Anak Muda Santri',
      targetAudiens = 'Umum / Masyarakat',
    }) => {
      const topik = topikKonten.trim() || 'Adab santri menyimak kitab saat ngaji';
      return `Buatkan 3 variasi hook (kalimat pembuka 3 detik pertama) dan draf caption Instagram/TikTok untuk konten pesantren kategori "${pilarKonten}" dengan topik: "${topik}".

Sesuaikan gaya bahasa yang ${gayaBahasa} untuk target audiens ${targetAudiens}, tidak menggurui secara kaku, dan sertakan ajakan interaksi (Call to Action) di akhir caption serta 5 hashtag yang relevan dengan pesantren dan NU.`;
    },
    sampleOutput: `3 Variasi Hook (3 Detik Pertama):
1. "Pernah sadar nggak, berkahnya ilmu sering berawal dari cara kita duduk saat ngaji?"
2. "Hal kecil di majelis ngaji ini sering bikin santri kangen berat setelah boyong."
3. "Bukan cuma soal cepat khatam, tapi soal adab menyimak kalam ulama."

Draf Caption:
Suasana hening saat menyimak kitab itu selalu punya tempat tersendiri di hati santri. Dari duduk yang rapi sampai catatan kecil di pinggir kitab, semuanya adalah latihan adab sebelum ilmu meresap ke hati.

Kalau Kang/Mbak alumni, bagian ngaji mana yang paling bikin rindu? Tulis di komentar ya!

#SantriDemak #RMIPCNUDemak #AyoMondok #NgajiKitab #PesantrenAswaja`,
  },
  {
    id: 'repurposing-kajian',
    shortTitle: 'Repurposing Kajian',
    title: 'Mesin Repurposing Materi Kajian',
    description:
      'Ubah satu catatan pengajian, kutipan kitab, atau transkrip singkat menjadi 3 format konten siap pakai sekaligus.',
    fields: [
      {
        name: 'materiMentah',
        label: 'Catatan Pengajian / Kutipan Kitab / Transkrip Singkat',
        type: 'textarea',
        placeholder:
          'Tempelkan catatan ngaji, dawuh Kiai, atau kutipan kitab di sini...',
        defaultValue:
          'Ilmu yang bermanfaat bukan diukur dari banyaknya kitab yang dibaca, tetapi dari seberapa besar adab dan pengamalan kita setelah mengaji.',
      },
    ],
    buildPrompt: ({
      materiMentah = '',
      targetAudiens = 'Umum / Masyarakat',
    }) => {
      const materi =
        materiMentah.trim() ||
        'Ilmu yang bermanfaat bukan diukur dari banyaknya kitab yang dibaca, tetapi dari seberapa besar adab dan pengamalan kita setelah mengaji.';
      return `Berikut adalah catatan/kutipan pengajian atau materi dari pondok kami:
"${materi}"

Target pembaca konten ini adalah ${targetAudiens}. Ubah materi di atas menjadi 3 bentuk output siap pakai:
1. Teks poster kutipan untuk Canva (maksimal 25 kata, padat dan berkesan).
2. Naskah narasi video pendek berdurasi sekitar 30-45 detik untuk TikTok/Reels.
3. Ringkasan poin edukatif singkat untuk caption Facebook atau artikel pendek.`;
    },
    sampleOutput: `1. Teks Poster Canva (19 kata):
"Banyaknya kitab yang dibaca tidak menjamin berkah, kecuali diiringi adab kepada guru dan pengamalan ilmu dalam keseharian."

2. Naskah Video Pendek (35 detik):
"Teman-teman, kadang kita bangga sudah khatam banyak kitab. Tapi pesan guru kita sederhana: ukuran ilmu yang bermanfaat bukan dari tebalnya buku yang kita baca, melainkan dari seberapa lembut adab kita setelah mengaji..."

3. Ringkasan Facebook:
Pengingat lembut dari pengajian pekan ini: ilmu sejati selalu tampak pada akhlak dan manfaatnya bagi sekitar.`,
  },
  {
    id: 'sop-kaderisasi',
    shortTitle: 'SOP & Kaderisasi',
    title: 'Penyusun SOP & Kaderisasi Santri',
    description:
      'Rancang alur kerja mingguan anti-keteteran untuk tim kecil sekaligus strategi kaderisasi santri baru agar regenerasi berjalan.',
    fields: [
      {
        name: 'jumlahAnggota',
        label: 'Jumlah Anggota Tim',
        type: 'select',
        options: ['1 Orang', '2 Orang', '3 Orang'],
        defaultValue: '2 Orang',
      },
      {
        name: 'targetUpload',
        label: 'Target Frekuensi Upload',
        type: 'select',
        options: ['2 kali seminggu', '3 kali seminggu', 'Setiap hari'],
        defaultValue: '3 kali seminggu',
      },
    ],
    buildPrompt: ({
      jumlahAnggota = '2 Orang',
      targetUpload = '3 kali seminggu',
      targetAudiens = 'Umum / Masyarakat',
    }) => {
      return `Bantu saya menyusun alur kerja mingguan sederhana untuk tim media pesantren beranggotakan ${jumlahAnggota} yang masing-masing punya kesibukan mengaji dan tugas pondok, agar bisa konsisten mengunggah konten ${targetUpload} untuk audiens ${targetAudiens} tanpa keteteran. Sertakan juga tips praktis melibatkan santri baru sebagai kader magang agar regenerasi tim tidak macet saat pengurus senior boyong.`;
    },
    sampleOutput: `Alur Kerja Tim 2 Orang (Target 3x Upload/Minggu):
• Senin (30 menit): Orang 1 menyiapkan 3 bahan teks/kutipan di Canva dari template tetap.
• Rabu (30 menit): Orang 2 merekam 3 klip pendek aktivitas santri & edit di CapCut.
• Jumat (20 menit): Jadwalkan/posting konten & balas komentar utama bersama.

Tips Kaderisasi Santri Baru:
• Ajak 2 santri kelas bawah sebagai "Asisten Dokumentasi" khusus memotret kegiatan pondok sebulan pertama sebelum belajar editing.`,
  },
];
