import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Flag, Layers, Users } from 'lucide-react';
import { KpiChip, SlideHeader } from '../components/deck/SlidePrimitives';
import { MILESTONES_10 } from '../data/projectData';

export function Slide01PhasesHitos() {
  const [selectedId, setSelectedId] = useState<string>('H10');
  const selected = MILESTONES_10.find((m) => m.id === selectedId) ?? MILESTONES_10[9]!;

  return (
    <div className="w-full h-full px-12 py-8 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="01 · FASES, SPRINTS, HISTORIAS DE USUARIO E HITOS"
        title="Cocina Flujo: Fases (91 + 39 días), Backlog e Hitos"
        subtitle="Horizonte de 130 días calendario: Fase 1 de desarrollo e integración (S/ 51,246.72 sin hardware) + Fase 2 de validación operativa."
        rightSlot={
          <div className="flex items-center gap-1.5 font-mono text-[11px]">
            <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white font-semibold flex items-center gap-1">
              <Users className="w-3 h-3 text-orange-400" /> Italo (Fases/Hitos)
            </span>
            <span className="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 font-semibold">
              Guillermo (HUs/Sprints)
            </span>
          </div>
        }
      />

      {/* Top Row: Phase 1 + Phase 2 + Concepts */}
      <div className="grid grid-cols-12 gap-3.5 mb-3">
        <div className="col-span-4 bg-slate-900 text-white rounded-2xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase text-orange-400 font-bold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Fase 1 (Finalizando)
            </span>
            <span className="font-mono text-xs font-bold text-teal-400">91 días</span>
          </div>
          <div className="text-xs text-slate-200 mt-1">
            <strong>01/09/2026 → 30/11/2026</strong> · Desarrollo, integración y verificación técnica.
          </div>
          <div className="mt-1.5 font-mono text-xs text-orange-300 font-bold">
            Presupuesto ref. (sin hardware): S/ 51,246.72
          </div>
        </div>

        <div className="col-span-3 bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10.5px] uppercase text-amber-800 font-bold">Fase 2 (+39 días)</span>
            <span className="font-mono text-xs font-bold text-slate-900">Total: 130 d</span>
          </div>
          <div className="text-xs text-slate-700 mt-1">
            Validación operativa en restaurante y ajustes.
          </div>
          <div className="mt-1.5 font-mono text-[11px] text-amber-900 font-semibold">
            Presupuesto: Pendiente de estimación
          </div>
        </div>

        <div className="col-span-5 grid grid-cols-3 gap-2">
          <KpiChip value="29 elem." label="18 HUs + 5 RNF + 6 RP (Matriz)" tone="teal" />
          <KpiChip value="89 vs 30+28" label="Pts matriz vs backlog S1/S2" tone="orange" />
          <KpiChip value="29/10/2026" label="Inicio Sprint 1 (incremental)" tone="neutral" />
        </div>
      </div>

      {/* Middle: HU vs Sprint vs Hito + 10 Hitos Interactive */}
      <div className="grid grid-cols-12 gap-3 mb-2.5">
        <div className="col-span-4 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-700">
          <strong className="text-slate-900">Historias (HUs):</strong> Qué necesita el usuario con criterios verificables (validar, guardar, distribuir).
        </div>
        <div className="col-span-4 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-700">
          <strong className="text-slate-900">Sprints:</strong> Agrupan construcción incremental para integrar sin esperar al final.
        </div>
        <div className="col-span-4 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-700">
          <strong className="text-slate-900">Hitos (0 días):</strong> Puntos de control en MS Project; el costo está en sus actividades.
        </div>
      </div>

      {/* 10 Hitos Grid */}
      <div className="flex-1 flex flex-col justify-between gap-2.5 min-h-0">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-orange-600">
            <Layers className="w-3.5 h-3.5" /> 10 Hitos Maestros (Clic para inspeccionar)
          </span>
          <div className="flex items-center gap-3 font-mono text-[10.5px]">
            <span className="inline-flex items-center gap-1 text-teal-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" /> H1–H8 Verificados
            </span>
            <span className="inline-flex items-center gap-1 text-amber-800">
              <Clock className="w-3.5 h-3.5 text-amber-600" /> H9–H10 Piloto/Cierre pendiente
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2 flex-1">
          {MILESTONES_10.map((m, idx) => {
            const isSelected = m.id === selectedId;
            const isPending = idx >= 8;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`text-left rounded-xl p-2.5 border-2 transition flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white border-orange-500 shadow-md'
                    : isPending
                      ? 'bg-amber-50/60 hover:bg-amber-50 border-amber-300/80 text-slate-900'
                      : 'bg-slate-50 hover:bg-white border-slate-200 hover:border-teal-400 text-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span
                      className={`font-mono text-[11px] font-extrabold px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-orange-600 text-white' : isPending ? 'bg-amber-200 text-amber-950' : 'bg-slate-900 text-white'
                      }`}
                    >
                      {m.id}
                    </span>
                    {m.gate && (
                      <span className={`font-mono text-[9.5px] px-1.5 py-0.5 rounded-full font-bold ${isSelected ? 'bg-teal-500/25 text-teal-300' : 'bg-teal-100 text-teal-800'}`}>
                        {m.gate}
                      </span>
                    )}
                  </div>
                  <div className="font-display font-bold text-[11.5px] leading-snug line-clamp-2">{m.title}</div>
                </div>
                <div className={`mt-1 font-mono text-[10px] ${isSelected ? 'text-orange-300' : 'text-slate-500'}`}>
                  {m.date} · {m.week}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Selected Detail + 3er Avance Lesson */}
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7 bg-slate-900 text-white rounded-xl px-4 py-2.5 flex items-center gap-3">
            <Flag className="w-4 h-4 text-orange-400 shrink-0" />
            <div className="text-xs leading-snug">
              <strong className="font-mono text-orange-400">{selected.id} ({selected.date}):</strong> {selected.title}.{' '}
              {selected.gateRule && <span className="text-teal-300">{selected.gateRule}</span>}
            </div>
          </div>
          <div className="col-span-5 bg-orange-50 border border-orange-200 rounded-xl px-3.5 py-2 text-[11.5px] text-orange-950 leading-snug">
            <strong>Incidencia documentada (3er avance):</strong> Entrega 16:30 vs. 12:00 (+4 h 30 min) por consolidación de entrevistas (Cap. 10).
          </div>
        </div>
      </div>
    </div>
  );
}
