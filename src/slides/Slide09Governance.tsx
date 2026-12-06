import { useState } from 'react';
import { CheckCircle2, Clock, Flag, GitMerge, ShieldCheck } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { MILESTONES_10 } from '../data/projectData';

export function Slide09Governance() {
  const [selectedId, setSelectedId] = useState<string>('H5');
  const selected = MILESTONES_10.find((m) => m.id === selectedId) ?? MILESTONES_10[0]!;

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="08 · DIRECCIÓN Y CONTROL DEL PROYECTO"
        title="Enfoque Híbrido (PMBOK + Scrum) e Hitos de Control"
        subtitle="Horizonte de 130 días calendario: Fase 1 (91 días · 01/09–30/11/2026) + Fase 2 (39 días validación/ajustes), gobernado por 10 Hitos."
        accentColor="teal"
      />

      {/* Compact Top Hybrid Bar */}
      <div className="grid grid-cols-12 gap-3 mb-3.5">
        <div className="col-span-6 bg-slate-900 text-white rounded-xl px-4 py-2.5 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal-500/20 text-teal-400 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="text-xs leading-snug">
            <span className="font-mono text-[10px] uppercase tracking-wider text-teal-400 font-bold">
              Envoltura Predictiva (PMBOK v6 / ISO 21502)
            </span>
            <div className="text-slate-200">Charter, EDT, MS Project, Costos, Riesgos y control formal de cambios.</div>
          </div>
        </div>

        <div className="col-span-6 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-100 text-orange-600 shrink-0">
            <GitMerge className="w-4 h-4" />
          </div>
          <div className="text-xs leading-snug">
            <span className="font-mono text-[10px] uppercase tracking-wider text-orange-600 font-bold">
              Núcleo Adaptativo (Scrum · 2 Sprints)
            </span>
            <div className="text-slate-700">Construcción iterativa de FJSSP, FM 2.º orden y KDS táctil con DoR/DoD.</div>
          </div>
        </div>
      </div>

      {/* Highlighted Milestones Header + Legend */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-md bg-orange-600 text-white font-mono text-[11px] font-bold uppercase tracking-wider">
            10 Hitos Maestros (Duración 0 d · Compuertas Gate)
          </span>
          <span className="text-xs text-slate-500">Haz clic en cualquier hito para inspeccionar su criterio de aprobación</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1 text-teal-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> H1–H8 Documentados/Verificados
          </span>
          <span className="inline-flex items-center gap-1 text-amber-800">
            <Clock className="w-3.5 h-3.5 text-amber-600" /> H9–H10 Piloto/Cierre pendiente
          </span>
        </div>
      </div>

      {/* Interactive 10 Milestones Visual Track */}
      <div className="flex-1 flex flex-col justify-between gap-3 min-h-0">
        <div className="grid grid-cols-5 gap-2.5 flex-1">
          {MILESTONES_10.map((m, idx) => {
            const isSelected = m.id === selectedId;
            const isPending = idx >= 8; // H9, H10 pending pilot/final signatures
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`text-left rounded-2xl p-3 border-2 transition flex flex-col justify-between cursor-pointer relative ${
                  isSelected
                    ? 'bg-slate-900 text-white border-orange-500 shadow-lg ring-2 ring-orange-500/25'
                    : isPending
                      ? 'bg-amber-50/60 hover:bg-amber-50 border-amber-300/80 text-slate-900'
                      : 'bg-slate-50 hover:bg-white border-slate-200 hover:border-teal-400 text-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span
                      className={`font-mono text-xs font-extrabold px-2 py-0.5 rounded-md ${
                        isSelected
                          ? 'bg-orange-600 text-white'
                          : isPending
                            ? 'bg-amber-200/80 text-amber-950'
                            : 'bg-slate-900 text-white'
                      }`}
                    >
                      {m.id}
                    </span>
                    {m.gate ? (
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          isSelected
                            ? 'bg-teal-500/25 text-teal-300 border border-teal-400/40'
                            : 'bg-teal-100 text-teal-800 border border-teal-200'
                        }`}
                      >
                        {m.gate}
                      </span>
                    ) : (
                      <span className={`font-mono text-[10px] ${isSelected ? 'text-slate-400' : 'text-slate-400'}`}>
                        {m.week}
                      </span>
                    )}
                  </div>
                  <div className="font-display font-bold text-[12.5px] leading-snug line-clamp-3">{m.title}</div>
                </div>

                <div className="mt-2 pt-1.5 border-t border-current/10 flex items-center justify-between font-mono text-[10.5px]">
                  <span className={isSelected ? 'text-orange-300 font-semibold' : isPending ? 'text-amber-900 font-semibold' : 'text-slate-600'}>
                    {m.date}
                  </span>
                  <span className={isSelected ? 'text-slate-400' : 'text-slate-400'}>{m.week}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Highlighted Milestone / Stage-Gate Detail Banner */}
        <div className="bg-slate-900 text-white border border-slate-800 rounded-2xl px-5 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2 rounded-xl bg-orange-600 text-white shrink-0">
              <Flag className="w-4 h-4" />
            </div>
            <div className="text-xs leading-snug">
              <div className="flex items-center gap-2">
                <strong className="font-mono text-orange-400">{selected.id} · {selected.phase} ({selected.date})</strong>
                {selected.gate && (
                  <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-mono text-[10px] font-bold">
                    Compuerta {selected.gate}
                  </span>
                )}
              </div>
              <div className="text-slate-100 font-medium mt-0.5">{selected.title}</div>
              {selected.gateRule && (
                <div className="text-slate-300 mt-0.5">
                  <strong className="text-teal-400">Criterio de pase:</strong> {selected.gateRule}
                </div>
              )}
            </div>
          </div>
          <span className="font-mono text-[11px] text-slate-400 shrink-0">10 / 10 Hitos</span>
        </div>
      </div>
    </div>
  );
}
