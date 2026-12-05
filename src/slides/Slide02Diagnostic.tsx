import { useState } from 'react';
import { AlertCircle, Building2, Flame, TrendingDown } from 'lucide-react';
import { SlideHeader, SourceTag } from '../components/deck/SlidePrimitives';
import { DIAGNOSTIC_LEVELS } from '../data/projectData';

type LevelKey = keyof typeof DIAGNOSTIC_LEVELS;

export function Slide02Diagnostic() {
  const [level, setLevel] = useState<LevelKey>('micro');
  const current = DIAGNOSTIC_LEVELS[level];

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="01 · DIAGNÓSTICO OPERATIVO Y EVIDENCIA DE CAMPO"
        title="El desorden analógico rompe la sincronía de mesa"
        subtitle="Evidencia sectorial (INEI, PRODUCE) y empírica en cocinas de Lima y San Miguel sobre el costo del «papelito en el ganchito»."
        rightSlot={
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setLevel('macro')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                level === 'macro' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" /> Macro
            </button>
            <button
              type="button"
              onClick={() => setLevel('meso')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                level === 'meso' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              <TrendingDown className="w-3.5 h-3.5" /> Meso
            </button>
            <button
              type="button"
              onClick={() => setLevel('micro')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                level === 'micro' ? 'bg-orange-600 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5" /> Micro (San Miguel)
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: 4 Stat Cards for selected level */}
        <div className="col-span-7 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-orange-600">
              {current.label}
            </span>
            <span className="text-xs text-slate-500">Haz clic en Macro / Meso / Micro para explorar niveles</span>
          </div>

          <div className="grid grid-cols-2 gap-4 flex-1">
            {current.stats.map((s) => (
              <div
                key={s.label}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[30px] font-bold text-slate-900 leading-none">{s.value}</div>
                  <p className="mt-2.5 text-[13.5px] text-slate-700 leading-snug">{s.label}</p>
                </div>
                <div className="mt-3">
                  <SourceTag text={s.source} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Root Causes & Bottlenecks */}
        <div className="col-span-5 bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-orange-400 mb-3">
              <AlertCircle className="w-4 h-4" /> 4 Causas Raíz del Problema Central
            </div>
            <div className="space-y-2.5">
              {current.barriers.map((b, idx) => (
                <div key={b} className="bg-slate-800/80 border border-slate-700/70 rounded-xl px-3.5 py-2.5 flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-orange-400 mt-0.5">0{idx + 1}</span>
                  <span className="text-[13px] text-slate-200 leading-snug">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Problema: Bajo rendimiento y desincronía por mesa</span>
            <span className="font-mono text-teal-400 font-semibold">Solución: KDS + FJSSP + FM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
