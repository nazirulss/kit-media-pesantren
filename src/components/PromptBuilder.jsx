import { useState, useEffect, useMemo } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  RotateCcw,
  Users,
  Eye,
  EyeOff,
  History,
  Trash2,
} from 'lucide-react';
import { promptTemplates, AUDIENCE_OPTIONS } from '../data/promptTemplates';

const HISTORY_STORAGE_KEY = 'kit_media_prompt_history_v1';

const PILLAR_TO_FORM_MAP = {
  'Dawuh & Kutipan Kitab': {
    pilarKonten: 'Dawuh & Kutipan Kitab',
    topikKonten: 'Kutipan nasihat Kiai / kitab tentang adab menuntut ilmu',
  },
  'Keseharian Santri / Day in the Life': {
    pilarKonten: 'Keseharian Santri',
    topikKonten: 'Suasana ngaji pagi & aktivitas santri sebelum subuh',
  },
  'Edukasi Fikih & Amaliyah NU': {
    pilarKonten: 'Edukasi Fikih & Amaliyah NU',
    topikKonten: 'Keutamaan dan tata cara amaliyah rutin santri di pondok',
  },
  'Edukasi Ringan & Amaliyah NU': {
    pilarKonten: 'Edukasi Fikih & Amaliyah NU',
    topikKonten: 'Keutamaan dan tata cara amaliyah rutin santri di pondok',
  },
  'Cuplikan Pengajian / Bahtsul Masail': {
    pilarKonten: 'Cuplikan Pengajian',
    topikKonten: 'Intisari pengajian kitab kuning tentang akhlak bermasyarakat',
  },
};

function buildInitialValues(pesantrenName) {
  const initial = {};
  promptTemplates.forEach((tpl) => {
    const vals = {};
    tpl.fields.forEach((f) => {
      if (f.name === 'namaPesantren' && pesantrenName) {
        vals[f.name] = pesantrenName;
      } else {
        vals[f.name] = f.defaultValue ?? '';
      }
    });
    initial[tpl.id] = vals;
  });
  return initial;
}

export default function PromptBuilder({
  pesantrenName,
  onPesantrenNameChange,
  preselectedPillar,
  onClearPreselectedPillar,
}) {
  const [activeTemplateId, setActiveTemplateId] = useState(
    promptTemplates[0].id
  );
  const [formValuesByTemplate, setFormValuesByTemplate] = useState(() =>
    buildInitialValues(pesantrenName)
  );
  const [targetAudiens, setTargetAudiens] = useState(AUDIENCE_OPTIONS[0]);
  const [copied, setCopied] = useState(false);
  const [showSampleOutput, setShowSampleOutput] = useState(false);
  const [promptHistory, setPromptHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(promptHistory));
    } catch {
      // Ignore storage errors
    }
  }, [promptHistory]);

  useEffect(() => {
    if (!preselectedPillar) return;
    const pillarTitle =
      typeof preselectedPillar === 'string'
        ? preselectedPillar
        : preselectedPillar.pillarTitle;
    const customTopic =
      typeof preselectedPillar === 'object'
        ? preselectedPillar.topicIdea || preselectedPillar.customTopic
        : null;

    const mapped = PILLAR_TO_FORM_MAP[pillarTitle];
    setActiveTemplateId('hook-caption');
    if (mapped || customTopic) {
      setFormValuesByTemplate((prev) => ({
        ...prev,
        'hook-caption': {
          ...prev['hook-caption'],
          pilarKonten: mapped?.pilarKonten || prev['hook-caption'].pilarKonten,
          topikKonten:
            customTopic ||
            mapped?.topikKonten ||
            prev['hook-caption'].topikKonten,
        },
      }));
    }
    if (onClearPreselectedPillar) {
      onClearPreselectedPillar();
    }
  }, [preselectedPillar, onClearPreselectedPillar]);

  const activeTemplate = useMemo(
    () =>
      promptTemplates.find((t) => t.id === activeTemplateId) ||
      promptTemplates[0],
    [activeTemplateId]
  );

  const currentValues = formValuesByTemplate[activeTemplate.id] || {};
  const generatedPrompt = activeTemplate.buildPrompt({
    ...currentValues,
    targetAudiens,
  });

  const wordCount = useMemo(
    () => generatedPrompt.trim().split(/\s+/).filter(Boolean).length,
    [generatedPrompt]
  );

  const handleFieldChange = (fieldName, value) => {
    setFormValuesByTemplate((prev) => ({
      ...prev,
      [activeTemplate.id]: {
        ...prev[activeTemplate.id],
        [fieldName]: value,
      },
    }));

    if (fieldName === 'namaPesantren' && onPesantrenNameChange) {
      onPesantrenNameChange(value);
    }
  };

  const handleResetTemplate = () => {
    const defaults = {};
    activeTemplate.fields.forEach((f) => {
      defaults[f.name] = f.defaultValue ?? '';
    });
    setFormValuesByTemplate((prev) => ({
      ...prev,
      [activeTemplate.id]: defaults,
    }));
  };

  const saveToHistory = (promptText) => {
    setPromptHistory((prev) => {
      const filtered = prev.filter((item) => item.prompt !== promptText);
      const entry = {
        id: Date.now(),
        title: activeTemplate.shortTitle,
        audience: targetAudiens,
        prompt: promptText,
        timestamp: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      return [entry, ...filtered].slice(0, 5);
    });
  };

  const copyTextToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyPrompt = async () => {
    await copyTextToClipboard(generatedPrompt);
    saveToHistory(generatedPrompt);
  };

  const handleCopyAndOpenAI = async (url) => {
    await copyTextToClipboard(generatedPrompt);
    saveToHistory(generatedPrompt);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-6">
      {/* Editorial Module Header (Directly on canvas, no redundant card box) */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-primary">
            AI Prompt Studio
          </p>
          <h2 className="mt-1 font-serif text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Racik Prompt Konten Pesantren
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Isi variabel singkat di kiri, lalu klik{' '}
            <span className="font-semibold text-ink">Salin &amp; Buka AI</span>{' '}
            untuk langsung dijalankan.
          </p>
        </div>

        {/* Clean Segmented Sub-tabs */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-surface p-1 sm:flex sm:flex-wrap">
          {promptTemplates.map((tpl) => {
            const isActive = tpl.id === activeTemplate.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  setActiveTemplateId(tpl.id);
                  setShowSampleOutput(false);
                }}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
                }`}
              >
                {tpl.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Workbench */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Variable Form */}
        <div className="rounded-xl border border-slate-200 bg-surface p-5 shadow-sm sm:p-6 lg:col-span-5">
          <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-ink">
                {activeTemplate.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {activeTemplate.description}
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetTemplate}
              title="Reset isian ke default"
              className="shrink-0 rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-ink"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* Target Audiens */}
          <div className="mt-4 space-y-2 border-b border-slate-100 pb-4">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Users className="h-3.5 w-3.5 text-primary" />
              Target Audiens
            </span>
            <div className="flex flex-wrap gap-1.5">
              {AUDIENCE_OPTIONS.map((aud) => {
                const selected = aud === targetAudiens;
                return (
                  <button
                    key={aud}
                    type="button"
                    onClick={() => setTargetAudiens(aud)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? 'bg-secondary text-ink'
                        : 'border border-slate-200 bg-background text-slate-600 hover:border-slate-300 hover:text-ink'
                    }`}
                  >
                    {aud}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {activeTemplate.fields.map((field) => {
              const val = currentValues[field.name] ?? '';
              return (
                <div key={field.name} className="space-y-1.5">
                  <label
                    htmlFor={`field-${activeTemplate.id}-${field.name}`}
                    className="block text-xs font-semibold text-slate-700"
                  >
                    {field.label}
                  </label>

                  {field.type === 'select' && (
                    <select
                      id={`field-${activeTemplate.id}-${field.name}`}
                      value={val}
                      onChange={(e) =>
                        handleFieldChange(field.name, e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  )}

                  {field.type === 'text' && (
                    <input
                      id={`field-${activeTemplate.id}-${field.name}`}
                      type="text"
                      value={val}
                      placeholder={field.placeholder}
                      onChange={(e) =>
                        handleFieldChange(field.name, e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  )}

                  {field.type === 'textarea' && (
                    <textarea
                      id={`field-${activeTemplate.id}-${field.name}`}
                      rows={5}
                      value={val}
                      placeholder={field.placeholder}
                      onChange={(e) =>
                        handleFieldChange(field.name, e.target.value)
                      }
                      className="w-full rounded-lg border border-slate-300 bg-background px-3 py-2 text-sm leading-relaxed text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Clean Prompt Sheet & Actions */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-surface p-5 shadow-sm sm:p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-bold text-ink">
                  Hasil Prompt Siap Pakai
                </h3>
                <span className="text-xs tabular-nums text-slate-400">
                  {wordCount} kata
                </span>
              </div>

              <div className="flex items-center gap-2">
                {copied && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-primary-light px-2.5 py-1 text-xs font-bold text-primary">
                    <Check className="h-3.5 w-3.5" />
                    Berhasil Disalin!
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowSampleOutput((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-background px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-ink"
                >
                  {showSampleOutput ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>Tutup Contoh</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>Contoh Hasil AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-slate-200/90 bg-background p-4 sm:p-5">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
                {generatedPrompt}
              </pre>
            </div>

            {showSampleOutput && activeTemplate.sampleOutput && (
              <div className="mt-4 border-l-2 border-secondary pl-4">
                <p className="text-xs font-bold text-ink">
                  Contoh Hasil AI (Referensi Pemula)
                </p>
                <pre className="mt-1.5 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {activeTemplate.sampleOutput}
                </pre>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white transition hover:bg-primary-dark sm:text-sm"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-secondary" />
                  <span>Berhasil Disalin!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-secondary" />
                  <span>Salin Prompt</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleCopyAndOpenAI('https://gemini.google.com/')}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-secondary bg-secondary-light px-4 py-2.5 text-xs font-bold text-ink transition hover:bg-secondary sm:flex-none sm:text-sm"
            >
              <span>Salin &amp; Buka Gemini</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => handleCopyAndOpenAI('https://chatgpt.com/')}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-surface px-4 py-2.5 text-xs font-bold text-ink transition hover:border-primary hover:text-primary sm:flex-none sm:text-sm"
            >
              <span>Salin &amp; Buka ChatGPT</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Prompt History */}
      {promptHistory.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-surface p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
              <History className="h-4 w-4 text-primary" />
              Riwayat 5 Prompt Terakhir
            </h3>
            <button
              type="button"
              onClick={() => setPromptHistory([])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Hapus
            </button>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {promptHistory.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-background p-3.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-primary">{item.title}</span>
                    <span className="text-slate-400">{item.timestamp}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Audiens: {item.audience}
                  </p>
                  <p className="mt-1.5 line-clamp-3 text-xs text-slate-700">
                    {item.prompt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyTextToClipboard(item.prompt)}
                  className="mt-3 inline-flex w-fit items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  <Copy className="h-3 w-3" />
                  Salin Ulang
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
