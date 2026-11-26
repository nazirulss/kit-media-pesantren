import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  ArrowRight,
  Sparkles,
  StickyNote,
} from 'lucide-react';
import { slidesData } from '../data/slidesData';

export default function SlideViewer({ onNavigateTab }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return true;
  });
  const [showNotes, setShowNotes] = useState(false);
  const containerRef = useRef(null);
  const touchStartRef = useRef({ x: null, y: null });

  const slide = slidesData[currentIndex];
  const totalSlides = slidesData.length;

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  }, [totalSlides]);

  const toggleFullscreen = useCallback(async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      const fs = Boolean(document.fullscreenElement);
      setIsFullscreen(fs);
      if (fs) {
        setIsSidebarOpen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPrev();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape' && isSidebarOpen && window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, toggleFullscreen, isSidebarOpen]);

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e) => {
    const { x: startX, y: startY } = touchStartRef.current;
    if (startX === null || startY === null) return;

    const touch = e.changedTouches[0];
    const diffX = touch.clientX - startX;
    const diffY = touch.clientY - startY;

    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.2) {
      if (diffX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    touchStartRef.current = { x: null, y: null };
  };

  const handleSelectSlide = (idx) => {
    setCurrentIndex(idx);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col gap-4 ${
        isFullscreen
          ? 'min-h-screen justify-center bg-slate-950 p-3 sm:p-6 lg:p-8'
          : ''
      }`}
    >
      {/* Top Toolbar (auto-hidden in Fullscreen) */}
      {!isFullscreen ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-surface px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-primary/40 hover:text-primary"
            >
              {isSidebarOpen ? (
                <>
                  <PanelLeftClose className="h-4 w-4 text-primary" />
                  <span>Sembunyikan Daftar Slide</span>
                </>
              ) : (
                <>
                  <PanelLeftOpen className="h-4 w-4 text-primary" />
                  <span>Tampilkan Daftar Slide</span>
                </>
              )}
            </button>
            <span className="text-xs font-semibold tabular-nums text-slate-500">
              Slide {currentIndex + 1} dari {totalSlides}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                showNotes
                  ? 'border-secondary bg-secondary-light text-ink'
                  : 'border-slate-200 bg-surface text-slate-600 hover:text-ink'
              }`}
            >
              <StickyNote className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Catatan Presenter</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              title="Mode Layar Penuh (Tekan F)"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-primary-dark"
            >
              <Maximize2 className="h-3.5 w-3.5 text-secondary" />
              <span>Fullscreen (F)</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="fixed right-4 top-4 z-40 flex items-center gap-2 opacity-30 transition-opacity hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-slate-200 shadow-lg backdrop-blur hover:bg-slate-800"
          >
            <PanelLeftOpen className="h-3.5 w-3.5" />
            <span>
              {currentIndex + 1}/{totalSlides}
            </span>
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            title="Keluar Fullscreen (Esc / F)"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary/95 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur hover:bg-primary"
          >
            <Minimize2 className="h-3.5 w-3.5 text-secondary" />
            <span>Keluar</span>
          </button>
        </div>
      )}

      {/* Main Workspace: Left Sidebar + Slide Stage */}
      <div className="flex items-start gap-5">
        {/* Desktop Inline Collapsible Left Sidebar */}
        {isSidebarOpen && !isFullscreen && (
          <aside
            aria-label="Daftar Slide"
            className="hidden w-64 shrink-0 flex-col rounded-xl border border-slate-200 bg-surface p-3 shadow-sm lg:flex xl:w-72"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Daftar Slide ({totalSlides})
              </span>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                title="Sembunyikan Sidebar"
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-ink"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-2.5 max-h-[540px] space-y-2 overflow-y-auto pr-1">
              {slidesData.map((s, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    className={`group flex w-full items-center gap-2.5 rounded-lg border p-2 text-left transition ${
                      active
                        ? 'border-primary bg-primary-light/60'
                        : 'border-slate-200/80 bg-background hover:border-primary/40'
                    }`}
                  >
                    <span
                      className={`w-4 shrink-0 text-center text-[11px] font-bold tabular-nums ${
                        active ? 'text-primary' : 'text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-11 w-20 shrink-0 rounded border border-slate-200 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`line-clamp-2 text-xs font-semibold leading-snug ${
                          active ? 'text-primary' : 'text-ink'
                        }`}
                      >
                        {s.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Mobile / Fullscreen Overlay Left Drawer */}
        {isSidebarOpen && (
          <div
            className={`fixed inset-0 z-50 flex justify-start bg-slate-950/40 backdrop-blur-[1px] ${
              isFullscreen ? '' : 'lg:hidden'
            }`}
            onClick={() => setIsSidebarOpen(false)}
          >
            <div
              className="flex h-full w-80 max-w-[85vw] flex-col border-r border-slate-200 bg-surface p-4 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-ink">
                  Daftar Materi ({totalSlides} Slide)
                </h3>
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
                {slidesData.map((s, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full rounded-lg border p-2.5 text-left transition ${
                        active
                          ? 'border-primary bg-primary-light/60'
                          : 'border-slate-200 bg-background hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={s.image}
                          alt={s.title}
                          className="h-11 w-20 shrink-0 rounded border border-slate-200 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] font-bold text-primary">
                            {s.badge}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-ink">
                            {s.title}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Right: Main 16:9 Slide Stage + Controls */}
        <div
          className={`min-w-0 flex-1 space-y-4 ${
            isFullscreen ? 'mx-auto max-w-6xl' : ''
          }`}
        >
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <img
              src={slide.image}
              alt={`${slide.badge}: ${slide.title}`}
              className="h-full w-full select-none object-contain"
              draggable={false}
            />
          </div>

          {/* Presenter Notes (Optional Toggle) */}
          {showNotes && !isFullscreen && (
            <div className="rounded-lg border-l-2 border-secondary bg-surface p-4 text-xs text-slate-700 shadow-sm sm:text-sm">
              <p className="font-bold text-ink">Catatan Presenter:</p>
              <p className="mt-1 leading-relaxed">{slide.presenterNote}</p>
            </div>
          )}

          {/* Bottom Prev / Next & CTA Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={goToPrev}
              disabled={currentIndex === 0}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm ${
                isFullscreen
                  ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-200 bg-surface text-ink hover:bg-slate-50'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-3">
              {slide.targetTab ? (
                <button
                  type="button"
                  onClick={() => onNavigateTab(slide.targetTab)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold shadow-sm transition sm:text-sm ${
                    slide.targetTab === 'prompt-studio'
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'bg-secondary text-ink hover:bg-secondary-dark hover:text-white'
                  }`}
                >
                  {slide.targetTab === 'prompt-studio' ? (
                    <Sparkles className="h-4 w-4 text-secondary" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                  <span>{slide.ctaLabel}</span>
                </button>
              ) : (
                <div className="hidden items-center gap-1.5 sm:flex">
                  {slidesData.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Ke Slide ${idx + 1}`}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentIndex
                          ? 'w-6 bg-primary'
                          : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={goToNext}
              disabled={currentIndex === totalSlides - 1}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-xs font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <span>Selanjutnya</span>
              <ChevronRight className="h-4 w-4 text-secondary" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
