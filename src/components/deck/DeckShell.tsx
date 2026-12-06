import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2, Printer, X } from 'lucide-react';
import { SLIDES_META } from '../../data/projectData';

interface DeckShellProps {
  slides: React.ReactNode[];
  currentIndex: number;
  isOverviewOpen: boolean;
  setIsOverviewOpen: (open: boolean) => void;
  isFullscreen: boolean;
  goToSlide: (index: number) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  toggleFullscreen: () => void;
}

const LOGICAL_WIDTH = 1440;
const LOGICAL_HEIGHT = 810;

export function DeckShell({
  slides,
  currentIndex,
  isOverviewOpen,
  setIsOverviewOpen,
  isFullscreen,
  goToSlide,
  nextSlide,
  prevSlide,
  toggleFullscreen,
}: DeckShellProps) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const paddingX = 24;
      const paddingY = 72; // room for bottom HUD bar
      const availW = Math.max(320, window.innerWidth - paddingX);
      const availH = Math.max(240, window.innerHeight - paddingY);
      const nextScale = Math.min(availW / LOGICAL_WIDTH, availH / LOGICAL_HEIGHT);
      setScale(nextScale);
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const activeMeta = SLIDES_META[currentIndex] ?? SLIDES_META[0]!;
  const progressPct = ((currentIndex + 1) / slides.length) * 100;

  return (
    <>
      {/* Interactive Screen Presentation */}
      <div className="no-print fixed inset-0 bg-slate-950 flex flex-col items-center justify-between select-none overflow-hidden">
        {/* Stage */}
        <main className="flex-1 w-full flex items-center justify-center relative overflow-hidden">
          <div
            style={{
              width: LOGICAL_WIDTH,
              height: LOGICAL_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
            }}
            className={`relative rounded-2xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.75)] overflow-hidden transition-colors duration-300 ${
              activeMeta.theme === 'dark' ? 'bg-[#0F172A] text-white' : 'bg-white text-slate-900'
            }`}
          >
            {slides[currentIndex]}
          </div>
        </main>

        {/* Minimalist Bottom HUD */}
        <footer className="w-full h-14 bg-slate-900/95 border-t border-slate-800/80 px-5 flex items-center justify-between text-slate-300 z-30">
          {/* Left: Slide indicator & title */}
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-orange-400 border border-slate-700/70">
              {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <span className="text-sm font-medium text-slate-200 truncate">{activeMeta.title}</span>
            <span className="hidden md:inline-block text-xs text-slate-500 font-mono">· {activeMeta.eyebrow}</span>
          </div>

          {/* Center: Quick slide dots */}
          <div className="hidden lg:flex items-center gap-1.5">
            {SLIDES_META.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                title={`${s.id}. ${s.title}`}
                aria-label={`Ir a diapositiva ${s.id}: ${s.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex ? 'w-6 bg-orange-500' : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevSlide}
              disabled={currentIndex === 0}
              title="Diapositiva anterior (←)"
              className="p-2 rounded-lg hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              disabled={currentIndex === slides.length - 1}
              title="Siguiente diapositiva (→ / Espacio)"
              className="p-2 rounded-lg hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-slate-800 mx-1" />

            <button
              type="button"
              onClick={() => setIsOverviewOpen(true)}
              title="Vista general de diapositivas (O)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-800 transition cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Índice</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              title="Imprimir / Exportar PDF 16:9 (P)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-800 transition cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF</span>
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              title="Pantalla completa (F)"
              className="p-2 rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </footer>

        {/* Progress strip */}
        <div className="fixed bottom-14 left-0 right-0 h-[2px] bg-slate-800/70 z-30">
          <div className="h-full bg-orange-500 transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>

        {/* Overview Modal */}
        {isOverviewOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm p-6 md:p-10 overflow-y-auto">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-orange-400">Índice del Deck</span>
                  <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                    Cocina Flujo — {slides.length} Diapositivas Interactivas
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOverviewOpen(false)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm cursor-pointer"
                >
                  <X className="w-4 h-4" /> Cerrar (Esc)
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {SLIDES_META.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`text-left rounded-xl p-4 border transition cursor-pointer ${
                        isActive
                          ? 'bg-orange-500/15 border-orange-500 text-white'
                          : 'bg-slate-900/90 border-slate-800 hover:border-slate-600 text-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold text-orange-400">
                          {String(slide.id).padStart(2, '0')}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                            slide.theme === 'dark' ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {slide.theme === 'dark' ? 'Dark' : 'Light'}
                        </span>
                      </div>
                      <div className="font-display font-semibold text-sm leading-snug">{slide.title}</div>
                      <div className="mt-1.5 text-[11px] text-slate-400 line-clamp-2">{slide.eyebrow}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Print-only stacked 16:9 slides */}
      <div className="hidden print:block">
        {slides.map((slide, idx) => {
          const meta = SLIDES_META[idx]!;
          return (
            <div
              key={meta.id}
              className={`print-deck-page ${meta.theme === 'dark' ? 'bg-[#0F172A] text-white' : 'bg-white text-slate-900'}`}
            >
              {slide}
            </div>
          );
        })}
      </div>
    </>
  );
}
