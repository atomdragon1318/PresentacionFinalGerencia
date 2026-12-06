import { useState } from 'react';
import { AlertTriangle, Cpu, ShieldCheck, UserCheck } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { REDUCTION_LIMITS } from '../data/projectData';

export function Slide05Limits() {
  const [selectedLimitId, setSelectedLimitId] = useState<string>('fisico');
  const [softwareEfficiencyPct, setSoftwareEfficiencyPct] = useState<number>(90);

  const physicalMin = 20;
  const avoidableWaitMin = 20;
  const reducedWaitMin = Number((avoidableWaitMin * (1 - softwareEfficiencyPct / 100)).toFixed(1));
  const resultingTotal = Number((physicalMin + reducedWaitMin).toFixed(1));
  const totalReductionPct = Math.round(((40 - resultingTotal) / 40) * 100);

  const selected = REDUCTION_LIMITS.find((l) => l.id === selectedLimitId) ?? REDUCTION_LIMITS[0]!;

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="05 · SUSTENTACIÓN TÉCNICA DE LÍMITES"
        title="¿Por qué la reducción no supera indefinidamente el 45%?"
        subtitle="Italo aclara que el 45% no es universal; Guillermo sustenta los límites físicos y operativos; Leonardo explica la dependencia del registro oportuno."
        rightSlot={
          <div className="flex items-center gap-1 font-mono text-[10.5px]">
            <span className="px-2 py-1 rounded bg-slate-900 text-white font-semibold">Italo</span>
            <span className="text-slate-400">→</span>
            <span className="px-2 py-1 rounded bg-teal-700 text-white font-semibold">Guillermo</span>
            <span className="text-slate-400">→</span>
            <span className="px-2 py-1 rounded bg-orange-600 text-white font-semibold">Leonardo</span>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Interactive 40m Decomposition */}
        <div className="col-span-6 bg-slate-900 text-white rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-orange-400 font-bold">
                Descomposición de una Orden de 40 Minutos
              </span>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                Reducción total: -{totalReductionPct}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-3">
              <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3">
                <div className="font-mono text-[10.5px] text-slate-400">BLOQUE IRREDUCTIBLE</div>
                <div className="font-mono text-2xl font-bold text-white mt-0.5">{physicalMin} min</div>
                <div className="text-[11.5px] text-slate-300 mt-1">Cocción física e inocuidad alimentaria (el software no cocina más rápido).</div>
              </div>
              <div className="bg-slate-800/80 border border-orange-500/40 rounded-xl p-3">
                <div className="font-mono text-[10.5px] text-orange-400">MARGEN OPTIMIZABLE</div>
                <div className="font-mono text-2xl font-bold text-orange-400 mt-0.5">{avoidableWaitMin} → {reducedWaitMin}m</div>
                <div className="text-[11.5px] text-slate-300 mt-1">Espera evitable y coordinación entre estaciones (donde actúa FJSSP + FM).</div>
              </div>
            </div>

            {/* Visual Stacked Bar */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="flex justify-between font-mono text-xs mb-2">
                <span>Tiempo resultante: <strong className="text-teal-400">{resultingTotal} min</strong> (de 40 min)</span>
                <span className="text-slate-400">Eficiencia sobre espera: {softwareEfficiencyPct}%</span>
              </div>
              <div className="h-6 w-full bg-slate-800 rounded-full overflow-hidden flex">
                <div className="bg-slate-500 h-full flex items-center justify-center font-mono text-[10px] font-bold" style={{ width: '50%' }}>
                  20m Físicos (Fijo)
                </div>
                <div
                  className="bg-orange-500 h-full flex items-center justify-center font-mono text-[10px] font-bold transition-all"
                  style={{ width: `${(reducedWaitMin / 40) * 100}%` }}
                >
                  {reducedWaitMin > 3 ? `${reducedWaitMin}m` : ''}
                </div>
              </div>
              <input
                type="range"
                min={20}
                max={95}
                step={5}
                value={softwareEfficiencyPct}
                onChange={(e) => setSoftwareEfficiencyPct(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer mt-3"
              />
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-800 text-xs text-slate-300 flex items-start gap-2">
            <Cpu className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
            <span>
              <strong>Conclusión técnica:</strong> El beneficio no crece indefinidamente solo mejorando el algoritmo; al agotar la espera evitable, bajar más requiere capacidad física o mejor <em>mise en place</em>.
            </span>
          </div>
        </div>

        {/* Right: 5 Interactive Factors outside software scope */}
        <div className="col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-0">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-slate-700">
                <AlertTriangle className="w-4 h-4 text-orange-600" /> 5 Factores Fuera del Alcance del Software
              </span>
              <span className="font-mono text-[10.5px] text-slate-500">Clic para sustentar</span>
            </div>

            <div className="space-y-2">
              {REDUCTION_LIMITS.map((item, idx) => {
                const active = item.id === selectedLimitId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedLimitId(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition cursor-pointer ${
                      active ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`font-mono text-xs font-bold ${active ? 'text-orange-400' : 'text-orange-600'}`}>0{idx + 1}</span>
                      <span className="font-display font-bold text-xs">{item.title}</span>
                    </div>
                    <span className={`font-mono text-[10.5px] px-2 py-0.5 rounded ${active ? 'bg-slate-800 text-teal-300' : 'bg-slate-100 text-slate-600'}`}>
                      {item.owner}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
            <div className="flex items-center justify-between font-mono text-[11px] font-bold text-teal-700 mb-1">
              <span className="inline-flex items-center gap-1.5">
                {selected.owner === 'Leonardo' ? <UserCheck className="w-3.5 h-3.5 text-orange-600" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                Sustento · {selected.title}
              </span>
              <span className="text-slate-500">Expone: {selected.owner}</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{selected.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
