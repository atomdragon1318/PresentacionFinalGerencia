import { useState } from 'react';
import { CheckCircle2, Target, XCircle } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { OBJECTIVES_DATA } from '../data/projectData';

export function Slide03ObjectivesScope() {
  const [tab, setTab] = useState<'objectives' | 'scope'>('objectives');

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="02 · PROPÓSITO, OBJETIVOS Y FRONTERA FUNCIONAL"
        title="Secuenciar tareas, predecir tiempos y acotar el alcance"
        accentColor="teal"
        rightSlot={
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setTab('objectives')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                tab === 'objectives' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              Objetivos (OG + OE1–OE4)
            </button>
            <button
              type="button"
              onClick={() => setTab('scope')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                tab === 'scope' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              Frontera de Alcance (In vs. Out)
            </button>
          </div>
        }
      />

      {tab === 'objectives' ? (
        <div className="flex-1 flex flex-col gap-4 min-h-0">
          {/* General Objective banner */}
          <div className="bg-slate-900 text-white rounded-2xl px-6 py-4 flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-teal-500/20 text-teal-400 shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-teal-400 font-semibold">
                Objetivo General del Proyecto
              </div>
              <p className="text-[14.5px] leading-snug text-slate-100 mt-0.5">{OBJECTIVES_DATA.general}</p>
            </div>
          </div>

          {/* 4 Specific Objectives */}
          <div className="grid grid-cols-4 gap-4 flex-1">
            {OBJECTIVES_DATA.specifics.map((oe, i) => (
              <div
                key={oe.id}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        i % 2 === 0 ? 'bg-teal-100 text-teal-800' : 'bg-orange-100 text-orange-800'
                      }`}
                    >
                      {oe.id}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">0{i + 1}/04</span>
                  </div>
                  <h3 className="font-display font-bold text-[15.5px] text-slate-900 leading-snug">{oe.title}</h3>
                  <p className="mt-2 text-[12.5px] text-slate-600 leading-relaxed">{oe.desc}</p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200 space-y-1.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Indicadores clave</div>
                  {oe.kpis.map((k) => (
                    <div key={k} className="text-[11.5px] font-medium text-slate-800 flex items-start gap-1.5">
                      <span className="text-teal-600 font-bold">•</span>
                      <span>{k}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
          {/* In Scope */}
          <div className="col-span-7 bg-teal-50/50 border border-teal-200 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 font-display font-bold text-lg text-teal-950">
                  <CheckCircle2 className="w-5 h-5 text-teal-700" /> Dentro del Alcance (Operación Interna)
                </span>
                <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 font-semibold">
                  7 Módulos · 18 HUs
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {OBJECTIVES_DATA.inScope.map((item) => (
                  <div key={item} className="bg-white border border-teal-100 rounded-xl px-3.5 py-2.5 text-[13px] text-slate-800 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-teal-600 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-teal-200/70 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase text-teal-900 font-semibold" title={OBJECTIVES_DATA.stationsNote}>
                4 estaciones SQLite (5 en diseño):
              </span>
              <div className="flex items-center gap-1.5 flex-wrap justify-end">
                {OBJECTIVES_DATA.stations.map((st) => (
                  <span key={st} className="px-2 py-0.5 rounded-md bg-white border border-teal-200 font-mono text-[11px] text-teal-900">
                    {st}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Out of Scope */}
          <div className="col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-900 mb-3">
                <XCircle className="w-5 h-5 text-orange-600" /> Exclusiones Explícitas (Fuera de Alcance)
              </div>
              <div className="space-y-2">
                {OBJECTIVES_DATA.outOfScope.map((item) => (
                  <div key={item} className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-[13px] text-slate-700 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 p-3 rounded-xl bg-orange-50 border border-orange-200 text-xs text-orange-950">
              <strong>Control de Alcance:</strong> El sistema excluye recomendación comercial de carta o POS/SUNAT para enfocar las 15 semanas en FJSSP + FM + KDS.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
