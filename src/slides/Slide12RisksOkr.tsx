import { useState } from 'react';
import { ShieldAlert, Target } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { OKRS_DATA, RISKS_DATA } from '../data/projectData';

export function Slide12RisksOkr() {
  const [selectedRiskId, setSelectedRiskId] = useState<string>('R02');
  const [selectedObjIdx, setSelectedObjIdx] = useState<number>(0);

  const selectedRisk = RISKS_DATA.find((r) => r.id === selectedRiskId) ?? RISKS_DATA[0]!;
  const currentObj = OKRS_DATA[selectedObjIdx] ?? OKRS_DATA[0]!;

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="11 · RIESGOS, CALIDAD Y RESULTADOS CLAVE"
        title="Gestión de Riesgos (R01–R07) y Tablero OKR"
        subtitle="Mitigación preventiva respaldada con 12% de contingencia y 4 Resultados Clave medibles con fórmulas verificables."
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Risks List + Selected Mitigation */}
        <div className="col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-0">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-orange-600">
                <ShieldAlert className="w-4 h-4" /> Riesgos Priorizados (Cap. 3.13 &amp; 7)
              </span>
              <span className="font-mono text-[10.5px] text-slate-500">Clic para ver mitigación</span>
            </div>

            <div className="space-y-1.5">
              {RISKS_DATA.map((r) => {
                const active = r.id === selectedRiskId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRiskId(r.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl border flex items-center justify-between gap-2 transition cursor-pointer ${
                      active ? 'bg-slate-900 text-white border-slate-900' : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`font-mono text-xs font-bold ${active ? 'text-orange-400' : 'text-orange-600'}`}>
                        {r.id}
                      </span>
                      <span className="text-xs font-semibold truncate">{r.title}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
                      <span className={`px-1.5 py-0.5 rounded ${active ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                        P:{r.prob}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded font-bold ${
                          r.impact === 'Alto' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-600'
                        }`}
                      >
                        I:{r.impact}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 bg-orange-50 border border-orange-200 rounded-xl p-3">
            <div className="flex items-center justify-between font-mono text-[11px] text-orange-800 font-bold mb-1">
              <span>Estrategia {selectedRisk.id}</span>
              <span>Responsable: {selectedRisk.owner}</span>
            </div>
            <p className="text-xs text-slate-800 leading-snug">{selectedRisk.mitigation}</p>
          </div>
        </div>

        {/* Right: OKR Interactive Board */}
        <div className="col-span-6 bg-slate-900 text-white rounded-2xl p-4 flex flex-col justify-between min-h-0">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-teal-400">
                <Target className="w-4 h-4" /> Tablero OKR (2 Objetivos · 4 KRs · 12 Iniciativas)
              </span>
              <div className="flex items-center gap-1 bg-slate-800 p-0.5 rounded-lg">
                {OKRS_DATA.map((o, idx) => (
                  <button
                    key={o.objId}
                    type="button"
                    onClick={() => setSelectedObjIdx(idx)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                      selectedObjIdx === idx ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {o.objId}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 mb-3">
              <div className="font-mono text-[10.5px] text-slate-400 uppercase">
                Objetivo {currentObj.objId} · Líder: {currentObj.leader}
              </div>
              <div className="font-display font-bold text-sm text-white mt-0.5 leading-snug">{currentObj.objective}</div>
            </div>

            <div className="space-y-3">
              {currentObj.krs.map((kr) => (
                <div key={kr.id} className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-orange-400">{kr.id}</span>
                    <span className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-slate-900 text-teal-300 border border-slate-700">
                      {kr.status}
                    </span>
                  </div>
                  <div className="font-display font-semibold text-[13.5px] text-white mt-1">{kr.target}</div>
                  <div className="font-mono text-[10.5px] text-slate-400 mt-1">Fórmula: {kr.formula}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {kr.initiatives.map((init) => (
                      <span key={init} className="text-[11px] bg-slate-900/80 border border-slate-700 px-2 py-0.5 rounded text-slate-300">
                        • {init}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>Calidad: SPI ≥ 1.00 · Backend &lt; 2.0 s · WS &lt; 1%</span>
            <span className="text-orange-400">Cierre piloto: Pendiente</span>
          </div>
        </div>
      </div>
    </div>
  );
}
