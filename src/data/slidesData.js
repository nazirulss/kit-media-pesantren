/**
 * Data lengkap 7 Slide Presentasi Kopdar Media Pesantren — RMI PCNU Demak
 * Menggunakan gambar slide beresolusi tinggi di /slides/slide-1.jpg s/d slide-7.jpg.
 */

export const SURVEY_SAMPLE_SIZE = 35;

const BASE = import.meta.env.BASE_URL;

export const slidesData = [
  {
    id: 1,
    badge: 'Slide 1 • Pembukaan',
    title: 'Konsolidasi & Strategi Konten Media Pesantren',
    subtitle:
      'Tindak Lanjut Halaqah Media Pesantren (PP. Futuhiyyah Mranggen) — RMI PCNU Demak',
    image: `${BASE}slides/slide-1.jpg`,
    presenterNote:
      'Sambutan hangat untuk seluruh pengelola media pesantren se-Kabupaten Demak. Hari ini kita membedah data kuesioner N=35 dan langkah praktis produksi konten rutin lewat HP & AI.',
  },
  {
    id: 2,
    badge: 'Slide 2 • Potret Kondisi (N = 35)',
    title: 'Potret Kondisi Kita Saat Ini',
    subtitle:
      '71,4% tim berisi 1–3 orang, 62,9% masih unggah insidental, namun kehadiran digital di IG (100%) dan TikTok (74,3%) sudah kuat.',
    image: `${BASE}slides/slide-2.jpg`,
    presenterNote:
      'Angka 100% di Instagram dan 74,3% di TikTok menunjukkan semangat dakwah digital sudah tinggi. Tantangannya ada di konsistensi karena 71,4% tim hanya 1–3 orang dan 42,9% merangkap pengurus pondok.',
  },
  {
    id: 3,
    badge: 'Slide 3 • Kendala Utama (N = 35)',
    title: 'Kendala Utama yang Kita Hadapi Bersama',
    subtitle:
      'Keterbatasan alat (74,3%), kurang SDM/rangkap tugas (74,3%), skill dasar & ide buntu (51,4%), hingga regenerasi tim (45,7%).',
    image: `${BASE}slides/slide-3.jpg`,
    presenterNote:
      'Karena 74,3% terkendala alat dan SDM rangkap tugas, solusinya bukan memaksa produksi berat ala studio TV, melainkan alur kerja ringan berbasis HP dan template.',
  },
  {
    id: 4,
    badge: 'Slide 4 • Modal Kekuatan (N = 35)',
    title: 'Modal Kekuatan Kita (Tools & AI)',
    subtitle:
      '94,3% sudah menguasai Canva & aplikasi edit video HP, serta 91,4% sudah akrab dengan asisten AI.',
    image: `${BASE}slides/slide-4.jpg`,
    presenterNote:
      '94,3% sudah bisa Canva/CapCut dan 91,4% sudah kenal AI (ChatGPT 71,4% paling dominan). Artinya kita tinggal menyatukan keduanya lewat template prompt yang terarah.',
  },
  {
    id: 5,
    badge: 'Slide 5 • Strategi Inti',
    title: '4 Pilar Konten Rutin Tanpa Menunggu Event Besar',
    subtitle:
      'Dawuh & Kutipan Kitab, Keseharian Santri, Edukasi Ringan & Amaliyah NU, serta Cuplikan Pengajian / Bahtsul Masail.',
    image: `${BASE}slides/slide-5.jpg`,
    presenterNote:
      'Cukup pilih satu pilar per minggu. Tidak perlu semua pilar dikerjakan sekaligus.',
  },
  {
    id: 6,
    badge: 'Slide 6 • Live Demo AI',
    title: 'Live Demo — AI Sebagai Asisten Tim Media Ramping',
    subtitle:
      'Dari satu catatan pengajian atau kutipan kitab menjadi draft caption, naskah video, dan poin poster dalam 1 menit.',
    image: `${BASE}slides/slide-6.jpg`,
    ctaLabel: 'Mulai Live Demo Prompt →',
    targetTab: 'prompt-studio',
    presenterNote:
      'Klik tombol "Mulai Live Demo Prompt" di bawah slide untuk langsung masuk ke AI Prompt Studio dan mempraktikkan pengisian variabel secara live di Google Meet.',
  },
  {
    id: 7,
    badge: 'Slide 7 • Penutup & RTL',
    title: 'Rencana Tindak Lanjut (RTL) & Tantangan Pekan Ini',
    subtitle:
      'Wajib publikasi minimal 1 konten rutin pekan ini dan bagikan tautan postingan di Grup WA RMI PCNU Demak.',
    image: `${BASE}slides/slide-7.jpg`,
    ctaLabel: 'Mulai Checklist Tantangan →',
    targetTab: 'rtl-tracker',
    presenterNote:
      'Silakan buka tab Tantangan Pekan Ini (RTL), centang progresnya, dan kirim link postingan ke Grup WA RMI PCNU Demak untuk saling dukung.',
  },
];
