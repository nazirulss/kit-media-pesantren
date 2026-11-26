import {
  BookOpen,
  Video,
  MessageCircleQuestion,
  Mic,
  ArrowRight,
} from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'Dawuh & Kutipan Kitab',
    specLine: 'Poster / Carousel • HP + Canva • 1080×1350 px (4:5)',
    icon: BookOpen,
    description:
      'Kutipan dawuh Masyayikh atau petikan hikmah kitab kuning yang relevan dengan kehidupan santri dan masyarakat.',
    tips: 'Gunakan 1–2 template warna tetap di Canva (font min 28pt) agar hemat waktu dan ciri khas akun pondok mudah dikenali.',
    sampleTopics: [
      'Adab lebih utama daripada ilmu sebelum belajar',
      'Pesan Kiai tentang istiqamah mengaji meski sedikit',
      "Kutipan Kitab Ta'lim Muta'allim soal menghormati guru",
    ],
  },
  {
    number: '02',
    title: 'Keseharian Santri / Day in the Life',
    specLine: 'Reels / TikTok 15–30 dtk • HP + CapCut • 1080×1920 px (9:16)',
    icon: Video,
    description:
      'Potret hangat aktivitas rutin santri: persiapan ngaji subuh, sorogan, roan/piket, hingga suasana makan bersama.',
    tips: 'Rekam 3 klip pendek (3–5 detik per klip) aktivitas harian lalu gabungkan di CapCut dengan musik instrumental syahdu.',
    sampleTopics: [
      'POV santri piket subuh dan persiapan mengaji',
      '30 detik suasana sorogan kitab di serambi',
      'Cerita hangat kebersamaan santri saat makan bareng',
    ],
  },
  {
    number: '03',
    title: 'Edukasi Fikih & Amaliyah NU',
    specLine: 'Carousel 4–5 Slide / Voice Over • Canva / CapCut • 4:5',
    icon: MessageCircleQuestion,
    description:
      'Penjelasan ringan seputar fikih ibadah sehari-hari dan tradisi Amaliyah An-Nahdliyah dengan bahasa yang ramah.',
    tips: 'Angkat pertanyaan praktis yang sering ditanyakan masyarakat atau wali santri, misalnya adab ziarah atau tata cara shalat sunnah.',
    sampleTopics: [
      'Kenapa di pesantren membiasakan tahlil dan ziarah kubur?',
      '3 adab sederhana saat masuk masjid agar lebih khusyuk',
      'Penjelasan singkat keutamaan shalat sunnah qabliyah subuh',
    ],
  },
  {
    number: '04',
    title: 'Cuplikan Pengajian / Bahtsul Masail',
    specLine: 'Highlight 30–60 dtk • HP + Auto Captions CapCut • 9:16',
    icon: Mic,
    description:
      'Potongan 1 poin penting dari pengajian rutin Kiai atau forum Bahtsul Masail santri yang langsung menjawab persoalan umat.',
    tips: 'Aktifkan fitur Auto Captions (subtitle otomatis) di CapCut agar tetap nyaman ditonton meski tanpa suara.',
    sampleTopics: [
      'Hukum dan adab bermedia sosial bagi santri menurut kitab',
      'Intisari pengajian malam Jumat tentang menjaga lisan',
      'Jawaban singkat Kiai soal membagi waktu ngaji dan tugas',
    ],
  },
];

export default function ContentPillars({ onSelectPillar }) {
  return (
    <div className="space-y-6">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">
          Panduan Ide Cepat
        </p>
        <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          4 Pilar Konten Rutin Pesantren
        </h2>
        <p className="mt-1 max-w-3xl text-sm text-slate-600">
          Pilih pilar di bawah atau klik salah satu ide topik siap pakai untuk
          langsung meracik prompt-nya di AI Prompt Studio.
        </p>
      </div>

      {/* 4 Pillar Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <article
              key={pillar.number}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-surface p-5 shadow-sm transition hover:border-primary/40 sm:p-6"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-dark">
                      Pilar {pillar.number}
                    </span>
                    <h3 className="text-base font-bold text-ink sm:text-lg">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {pillar.specLine}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>

                {/* Restrained Left-Bordered Tips Callout */}
                <div className="mt-4 border-l-2 border-secondary pl-3.5">
                  <p className="text-xs font-bold text-ink">
                    Tips Produksi Hemat Waktu
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {pillar.tips}
                  </p>
                </div>

                {/* Topic Starters */}
                <div className="mt-4 border-t border-slate-100 pt-3.5">
                  <p className="mb-2 text-xs font-semibold text-slate-500">
                    Ide topik siap pakai:
                  </p>
                  <div className="space-y-1.5">
                    {pillar.sampleTopics.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => onSelectPillar(pillar.title, topic)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-background px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:border-primary/50 hover:bg-primary-light/40 hover:text-primary"
                      >
                        <span>“{topic}”</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectPillar(pillar.title)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white transition hover:bg-primary-dark sm:w-auto sm:text-sm"
                >
                  <span>Racik Prompt Pilar Ini</span>
                  <ArrowRight className="h-4 w-4 text-secondary" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
