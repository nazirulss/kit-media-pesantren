import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  CheckCircle2,
  Circle,
  Send,
  Copy,
  Check,
  RotateCcw,
  Award,
  AlertCircle,
  Cloud,
  Loader2,
  LogIn,
  ExternalLink,
  RefreshCw,
  UploadCloud,
} from 'lucide-react';
import {
  getMyProgress,
  saveProgress,
  getDashboard,
} from '../services/sheetsApi';

const CHECKLIST_STORAGE_KEY = 'kit_media_rtl_checklist_v1';
const POST_LINK_STORAGE_KEY = 'kit_media_rtl_post_link_v1';
const PILLAR_STORAGE_KEY = 'kit_media_rtl_pillar_v1';

const PILLAR_OPTIONS = [
  'Dawuh & Kutipan Kitab',
  'Keseharian Santri / Day in the Life',
  'Edukasi Fikih & Amaliyah NU',
  'Cuplikan Pengajian / Bahtsul Masail',
];

const RTL_STEPS = [
  {
    id: 'step-1',
    title: 'Pilih 1 dari 4 Pilar Konten rutin untuk pekan ini.',
    hint: 'Bisa lihat panduan cepat di tab "4 Pilar Konten".',
  },
  {
    id: 'step-2',
    title: 'Racik draf ide/caption menggunakan AI Prompt Studio.',
    hint: 'Salin prompt dan jalankan di ChatGPT atau Gemini.',
  },
  {
    id: 'step-3',
    title: 'Produksi visual/video di Canva atau CapCut.',
    hint: 'Target waktu produksi maksimal 30–45 menit saja.',
  },
  {
    id: 'step-4',
    title: 'Unggah konten ke Instagram atau TikTok resmi pesantren.',
    hint: 'Pastikan caption ramah dan menyertakan ajakan interaksi.',
  },
  {
    id: 'step-5',
    title: 'Laporkan tautan postingan ke Grup WA RMI PCNU Demak.',
    hint: 'Gunakan generator laporan di samping agar format rapi.',
  },
];

function isValidHttpUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function RtlTracker({
  pesantrenName,
  onPesantrenNameChange,
  authSession,
  onOpenAuth,
}) {
  const [checkedIds, setCheckedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedPillar, setSelectedPillar] = useState(() => {
    try {
      return localStorage.getItem(PILLAR_STORAGE_KEY) || PILLAR_OPTIONS[0];
    } catch {
      return PILLAR_OPTIONS[0];
    }
  });

  const [postLink, setPostLink] = useState(() => {
    try {
      return localStorage.getItem(POST_LINK_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [copiedReport, setCopiedReport] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [syncStatus, setSyncStatus] = useState('idle'); // 'idle' | 'syncing' | 'synced' | 'error'
  const [submittingShowcase, setSubmittingShowcase] = useState(false);
  const [showcaseSuccess, setShowcaseSuccess] = useState(false);
  const [showcaseItems, setShowcaseItems] = useState([]);
  const [showcaseLoading, setShowcaseLoading] = useState(false);
  const hasHydratedRemoteRef = useRef(false);

  const user = authSession?.user || null;
  const pinHash = authSession?.pin_hash || '';

  // LocalStorage persistence
  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(PILLAR_STORAGE_KEY, selectedPillar);
    } catch {
      // Ignore storage errors
    }
  }, [selectedPillar]);

  useEffect(() => {
    try {
      localStorage.setItem(POST_LINK_STORAGE_KEY, postLink);
    } catch {
      // Ignore storage errors
    }
  }, [postLink]);

  // Load remote progress when logged in
  useEffect(() => {
    if (!user?.pesantren_id || user.role === 'admin') return;
    let active = true;
    hasHydratedRemoteRef.current = false;

    getMyProgress(user.pesantren_id)
      .then((res) => {
        if (!active) return;
        if (res.progress) {
          setCheckedIds(res.progress.checked_steps || []);
          if (res.progress.pilar_konten) {
            setSelectedPillar(res.progress.pilar_konten);
          }
          setPostLink(res.progress.post_link || '');
        }
        hasHydratedRemoteRef.current = true;
        setSyncStatus('synced');
      })
      .catch(() => {
        if (active) {
          hasHydratedRemoteRef.current = true;
          setSyncStatus('error');
        }
      });

    return () => {
      active = false;
    };
  }, [user?.pesantren_id, user?.role]);

  // Debounced auto-sync to Google Sheet when logged in
  useEffect(() => {
    if (!user?.pesantren_id || !pinHash || user.role === 'admin') return;
    if (!hasHydratedRemoteRef.current) return;

    setSyncStatus('syncing');
    const timer = setTimeout(() => {
      saveProgress({
        pesantren_id: user.pesantren_id,
        pin_hash: pinHash,
        pilar_konten: selectedPillar,
        checked_steps: checkedIds,
        post_link: postLink.trim(),
      })
        .then(() => {
          setSyncStatus('synced');
        })
        .catch(() => {
          setSyncStatus('error');
        });
    }, 600);

    return () => clearTimeout(timer);
  }, [user, pinHash, checkedIds, selectedPillar, postLink]);

  // Load Etalase Karya Se-Demak (auto-poll every 25s)
  const loadShowcase = useCallback(async () => {
    setShowcaseLoading(true);
    try {
      const res = await getDashboard();
      const submitted = (res.rows || []).filter(
        (r) => r.post_link && r.post_link.trim().length > 0
      );
      setShowcaseItems(submitted);
    } catch {
      // Silent fallback if offline
    } finally {
      setShowcaseLoading(false);
    }
  }, []);

  useEffect(() => {
    loadShowcase();
    const timer = setInterval(loadShowcase, 25000);
    return () => clearInterval(timer);
  }, [loadShowcase]);

  const requireAuth = () => {
    if (user?.pesantren_id) return true;
    setValidationError(
      'Silakan masuk atau daftar akun tim pesantren terlebih dahulu untuk mengisi RTL.'
    );
    if (onOpenAuth) onOpenAuth();
    return false;
  };

  const toggleStep = (id) => {
    if (!requireAuth()) return;
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => {
    if (!requireAuth()) return;
    setCheckedIds([]);
  };

  const startNewWeekChallenge = () => {
    setCheckedIds([]);
    setPostLink('');
    setValidationError('');
  };

  const completedCount = checkedIds.length;
  const progressPercent = Math.round((completedCount / RTL_STEPS.length) * 100);
  const isAllDone = completedCount === RTL_STEPS.length;

  const isNameValid = pesantrenName.trim().length > 0;
  const isLinkValid = isValidHttpUrl(postLink);
  const canSendReport = isNameValid && isLinkValid;

  const reportMessage = useMemo(() => {
    const nama = pesantrenName.trim() || '[Nama Pesantren]';
    const link = postLink.trim() || '[Link Postingan IG/TikTok]';
    return `Assalamu'alaikum warahmatullahi wabarakatuh.
Izin setor tantangan konten rutin pekan ini dari *${nama}*
📌 Pilar: *${selectedPillar}*
🔗 ${link}
Mohon dukungan like & komentarnya, Kang/Mbak. Matur nuwun! 🙏`;
  }, [pesantrenName, selectedPillar, postLink]);

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(reportMessage)}`;

  const handleSendWhatsApp = (e) => {
    if (!requireAuth()) {
      e.preventDefault();
      return;
    }
    if (!isNameValid) {
      e.preventDefault();
      setValidationError('Mohon isi Nama Pesantren terlebih dahulu.');
      return;
    }
    if (!isLinkValid) {
      e.preventDefault();
      setValidationError(
        'Mohon masukkan Link Postingan yang valid (diawali https:// atau http://).'
      );
      return;
    }
    setValidationError('');
  };

  const handleCopyReport = async () => {
    if (!requireAuth()) return;
    if (!canSendReport) {
      setValidationError(
        !isNameValid
          ? 'Mohon isi Nama Pesantren sebelum menyalin laporan.'
          : 'Mohon masukkan Link Postingan yang valid (diawali https://).'
      );
      return;
    }
    setValidationError('');
    try {
      await navigator.clipboard.writeText(reportMessage);
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  };

  const handleSubmitToShowcase = async () => {
    if (!isNameValid) {
      setValidationError('Mohon isi Nama Pesantren terlebih dahulu.');
      return;
    }
    if (!isLinkValid) {
      setValidationError(
        'Mohon masukkan Link Postingan yang valid (diawali https:// atau http://).'
      );
      return;
    }
    if (!user?.pesantren_id || !pinHash) {
      setValidationError(
        'Silakan masuk dengan akun tim pesantren terlebih dahulu untuk menyetor ke Etalase.'
      );
      if (onOpenAuth) onOpenAuth();
      return;
    }

    setValidationError('');
    setSubmittingShowcase(true);
    setSyncStatus('syncing');
    try {
      await saveProgress({
        pesantren_id: user.pesantren_id,
        pin_hash: pinHash,
        pilar_konten: selectedPillar,
        checked_steps: checkedIds,
        post_link: postLink.trim(),
      });
      setSyncStatus('synced');
      await loadShowcase();
      setShowcaseSuccess(true);
      setTimeout(() => setShowcaseSuccess(false), 3000);
    } catch (err) {
      setSyncStatus('error');
      setValidationError(err.message || 'Gagal menyetor karya ke Etalase.');
    } finally {
      setSubmittingShowcase(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Editorial Header + Progress Bar */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                Rencana Tindak Lanjut (RTL)
              </p>
              {user && user.role !== 'admin' && (
                <span className="inline-flex items-center gap-1 rounded-md bg-surface px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                  {syncStatus === 'syncing' ? (
                    <>
                      <Loader2 className="h-3 w-3 animate-spin text-primary" />
                      <span>Menyinkronkan...</span>
                    </>
                  ) : syncStatus === 'error' ? (
                    <span>Mode Lokal</span>
                  ) : (
                    <>
                      <Cloud className="h-3 w-3 text-primary" />
                      <span>Tersinkron ke RMI</span>
                    </>
                  )}
                </span>
              )}
            </div>
            <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Tantangan 1 Konten Rutin Pekan Ini
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Centang progres langkah di bawah lalu setor tautan postingan ke
              Grup WA RMI PCNU Demak.
            </p>
          </div>

          <div className="text-right">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Progres Pekan Ini
            </p>
            <p className="text-xl font-extrabold tabular-nums text-primary">
              {completedCount}/{RTL_STEPS.length}{' '}
              <span className="text-sm font-semibold text-slate-500">
                ({progressPercent}%)
              </span>
            </p>
          </div>
        </div>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Login Prompt Banner (if not logged in) */}
      {!user && (
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 border-l-4 border-l-secondary bg-surface p-4 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-ink">
              Masuk dengan Akun Tim Pesantren
            </p>
            <p className="text-xs text-slate-600">
              Agar progres RTL Anda tercatat otomatis di rekap RMI PCNU Demak
              dan tampil di Etalase Karya se-Demak.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAuth}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark"
          >
            <LogIn className="h-3.5 w-3.5 text-secondary" />
            <span>Masuk / Daftar Tim</span>
          </button>
        </div>
      )}

      {/* Restrained Completion Banner */}
      {isAllDone && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 border-l-4 border-l-primary bg-surface p-5 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary-light text-secondary-dark">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-ink">
                Alhamdulillah, Tantangan Pekan Ini Tuntas
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                Terima kasih telah menghidupkan dakwah digital pesantren bersama
                RMI PCNU Demak.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={startNewWeekChallenge}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-background px-4 py-2 text-xs font-bold text-ink transition hover:border-primary hover:text-primary sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Mulai Tantangan Pekan Baru</span>
          </button>
        </div>
      )}

      {/* 2-Column Content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: 5-Step Checklist */}
        <div className="rounded-xl border border-slate-200 bg-surface p-5 shadow-sm sm:p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-ink">
              5 Langkah Aksi Pasca-Kopdar
            </h3>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>

          <div className="mt-4 space-y-2.5">
            {RTL_STEPS.map((step, idx) => {
              const isChecked = checkedIds.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => toggleStep(step.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition ${
                    isChecked
                      ? 'border-primary/30 bg-primary-light/50'
                      : 'border-slate-200 bg-background hover:border-slate-300'
                  }`}
                >
                  {isChecked ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  ) : (
                    <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        isChecked ? 'text-primary line-through' : 'text-ink'
                      }`}
                    >
                      {idx + 1}. {step.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{step.hint}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: WhatsApp Report Generator */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-surface p-5 shadow-sm sm:p-6 lg:col-span-6">
          <div>
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-ink">
                Generator Laporan Setor Tugas (WA)
              </h3>
              <p className="mt-0.5 text-xs text-slate-600">
                Isi nama pesantren, pilih pilar konten, dan tempel tautan
                postingan.
              </p>
            </div>

            <div className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="rtl-pesantren-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Nama Pesantren <span className="text-red-500">*</span>
                </label>
                <input
                  id="rtl-pesantren-name"
                  type="text"
                  value={pesantrenName}
                  readOnly={!user?.pesantren_id}
                  onMouseDown={(e) => {
                    if (!requireAuth()) e.preventDefault();
                  }}
                  onFocus={(e) => {
                    if (!requireAuth()) e.target.blur();
                  }}
                  onChange={(e) => {
                    onPesantrenNameChange(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Contoh: PP. Futuhiyyah Mranggen"
                  className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rtl-pillar-select"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Pilar Konten yang Dikerjakan
                </label>
                <select
                  id="rtl-pillar-select"
                  value={selectedPillar}
                  onMouseDown={(e) => {
                    if (!requireAuth()) e.preventDefault();
                  }}
                  onChange={(e) => {
                    if (!requireAuth()) return;
                    setSelectedPillar(e.target.value);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {PILLAR_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="rtl-post-link"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Link Postingan (Instagram / TikTok){' '}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="rtl-post-link"
                  type="url"
                  value={postLink}
                  readOnly={!user?.pesantren_id}
                  onMouseDown={(e) => {
                    if (!requireAuth()) e.preventDefault();
                  }}
                  onFocus={(e) => {
                    if (!requireAuth()) e.target.blur();
                  }}
                  onChange={(e) => {
                    setPostLink(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="https://www.instagram.com/reel/..."
                  className={`w-full rounded-lg border bg-background px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 ${
                    postLink.trim() && !isLinkValid
                      ? 'border-amber-400 focus:border-amber-500 focus:ring-amber-200'
                      : 'border-slate-300 focus:border-primary focus:ring-primary/20'
                  }`}
                />
                {postLink.trim() && !isLinkValid && (
                  <p className="text-[11px] font-medium text-amber-700">
                    Pastikan tautan diawali dengan https:// atau http://
                  </p>
                )}
              </div>

              {validationError && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-slate-700">
                  Pratinjau Pesan WhatsApp
                </span>
                <div className="rounded-lg border border-slate-200 bg-background p-4">
                  <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-800 sm:text-sm">
                    {reportMessage}
                  </pre>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleSubmitToShowcase}
              disabled={submittingShowcase}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-xs font-bold text-ink shadow-sm transition hover:bg-secondary-dark hover:text-white disabled:opacity-60 sm:flex-none sm:text-sm"
            >
              {submittingShowcase ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Menyetor...</span>
                </>
              ) : showcaseSuccess ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Tampil di Etalase ✓</span>
                </>
              ) : (
                <>
                  <UploadCloud className="h-4 w-4" />
                  <span>Setor ke Etalase</span>
                </>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSendWhatsApp}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                canSendReport
                  ? 'bg-primary text-white hover:bg-primary-dark'
                  : 'bg-primary/70 text-white/90 hover:bg-primary/80'
              }`}
            >
              <Send className="h-4 w-4 text-secondary" />
              <span>Kirim ke WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-surface px-3.5 py-2.5 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary sm:text-sm"
            >
              {copiedReport ? (
                <>
                  <Check className="h-4 w-4 text-primary" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Etalase Karya Se-Demak */}
      <div className="rounded-xl border border-slate-200 bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-base font-bold text-ink">
              Etalase Karya Pesantren Se-Demak
            </h3>
            <p className="text-xs text-slate-500">
              Mari saling dukung like &amp; komentar pada postingan pesantren
              yang sudah setor pekan ini.
            </p>
          </div>
          <button
            type="button"
            onClick={loadShowcase}
            disabled={showcaseLoading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-background px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-primary"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${showcaseLoading ? 'animate-spin' : ''}`}
            />
            <span>Segarkan</span>
          </button>
        </div>

        {showcaseItems.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500 sm:text-sm">
            Belum ada karya yang disetor ke Etalase pekan ini. Jadilah
            pesantren pertama!
          </p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {showcaseItems.map((item) => (
              <div
                key={item.pesantren_id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-background p-3.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-ink">
                      {item.nama_pesantren}
                    </p>
                    {item.is_reposted && (
                      <span className="shrink-0 rounded bg-primary-light px-1.5 py-0.5 text-[10px] font-bold text-primary">
                        Repost RMI
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Kec. {item.kecamatan || '-'} •{' '}
                    {item.pilar_konten || 'Konten Rutin'}
                  </p>
                </div>

                <a
                  href={item.post_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  <span>Buka &amp; Dukung Postingan</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
