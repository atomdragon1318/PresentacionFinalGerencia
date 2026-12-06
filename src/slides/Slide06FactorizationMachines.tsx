import { useState } from 'react';
import { HelpCircle, Info } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { FmEtaPlayground } from '../components/interactive/FmEtaPlayground';
import { BASELINE_REFERENCE, FM_INSPECTOR_ITEMS } from '../data/projectData';

export function Slide06FactorizationMachines() {
  const { fmModel, fmSqliteCopy } = BASELINE_REFERENCE;
  const [selectedItemId, setSelectedItemId] = useState<string>('r2');
  const [modelVer, setModelVer] = useState<'sqlite' | 'baseline'>('sqlite');

  const selectedItem =
    FM_INSPECTOR_ITEMS.find((item) => item.id === selectedItemId) ?? FM_INSPECTOR_ITEMS[0]!;

  const hyperButtons = [
    { id: 'latentDimK', label: 'latentDimK', val: String(fmModel.config.latentDimK) },
    { id: 'maxEpochs', label: 'maxEpochs', val: String(fmModel.config.maxEpochs) },
    { id: 'regWV', label: 'regW / regV', val: `${fmModel.config.regW} / ${fmModel.config.regV}` },
    { id: 'minR2Threshold', label: 'minR²Threshold', val: String(fmModel.config.minR2Threshold) },
  ];

  const isSqlite = modelVer === 'sqlite';
  const metricCards = [
    {
      id: 'r2',
      value: isSqlite ? String(fmSqliteCopy.r2) : String(fmModel.r2),
      label: isSqlite ? 'Coeficiente R² (meta ≥ 0.85 · falta)' : 'Coeficiente R² (meta ≥ 0.85)',
      baseCls: isSqlite ? 'bg-amber-50/80 border-amber-200 text-amber-950' : 'bg-teal-50/80 border-teal-200 text-teal-950',
      subCls: isSqlite ? 'text-amber-800' : 'text-teal-800',
    },
    {
      id: 'mape',
      value: isSqlite ? `${fmSqliteCopy.mapePct}%` : `${fmModel.mapePct}%`,
      label: 'MAPE (meta < 15%)',
      baseCls: 'bg-orange-50/80 border-orange-200 text-orange-950',
      subCls: 'text-orange-800',
    },
    {
      id: 'mae',
      value: isSqlite ? `${fmSqliteCopy.maeMin}m` : `${fmModel.maeMin}m`,
      label: isSqlite ? 'MAE en copia SQLite (min)' : `MAE FM (vs ${fmModel.baselineMaeMin}m base)`,
      baseCls: 'bg-white border-slate-200 text-slate-900',
      subCls: 'text-slate-600',
    },
    {
      id: 'mae_red',
      value: isSqlite ? '240 + 716' : '-52.5%',
      label: isSqlite ? 'Reg. sintéticos + externos' : 'Reducción de MAE vs promedio',
      baseCls: 'bg-slate-900 border-slate-800 text-white',
      subCls: 'text-slate-300',
    },
  ];

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="05 · NÚCLEO ALGORÍTMICO II · PREDICCIÓN CONTEXTUAL DE ETA"
        title="Factorization Machines (2.º Orden) para estimar tiempos"
        subtitle="Captura interacciones cruzadas entre plato, estación, oleada, carga concurrente y hora punta con complejidad lineal O(k · n)."
        accentColor="teal"
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Interactive Hyperparameters + Metrics + Live Definition Inspector */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5 min-h-0">
          {/* Dark Math + Clickable Hyperparameters */}
          <div className="bg-slate-900 text-white rounded-2xl p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-teal-400">
                Formulación Matemática (Rendle, 2010; Zhu et al., 2020)
              </span>
              <span className="font-mono text-[10px] text-slate-400">Clic en parámetro</span>
            </div>
            <div className="font-mono text-[13px] bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-orange-300">
              ŷ(x) = w₀ + Σ wᵢxᵢ + Σᵢ&lt;ⱼ ⟨vᵢ, vⱼ⟩ xᵢxⱼ
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              {hyperButtons.map((hp) => {
                const active = selectedItemId === hp.id;
                return (
                  <button
                    key={hp.id}
                    type="button"
                    onClick={() => setSelectedItemId(hp.id)}
                    className={`text-left px-2.5 py-1.5 rounded-lg border font-mono text-[11px] flex items-center justify-between transition cursor-pointer ${
                      active
                        ? 'bg-orange-600/25 border-orange-400 text-white ring-1 ring-orange-400'
                        : 'bg-slate-800/70 border-slate-700/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <span className="truncate flex items-center gap-1">
                      <HelpCircle className={`w-3 h-3 shrink-0 ${active ? 'text-orange-400' : 'text-slate-500'}`} />
                      {hp.label}
                    </span>
                    <strong className={hp.id === 'minR2Threshold' ? 'text-orange-400' : 'text-white'}>{hp.val}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clickable Result Metrics */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex-1 flex flex-col justify-between min-h-0">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200 text-[10.5px]">
                  <button
                    type="button"
                    onClick={() => setModelVer('sqlite')}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      isSqlite ? 'bg-slate-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    SQLite (240+716)
                  </button>
                  <button
                    type="button"
                    onClick={() => setModelVer('baseline')}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      !isSqlite ? 'bg-teal-700 text-white' : 'text-slate-600'
                    }`}
                  >
                    fm-v1.0 (240)
                  </button>
                </div>
                <span className="font-mono text-[10px] text-orange-600 font-semibold">Clic en métrica</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {metricCards.map((m) => {
                  const active = selectedItemId === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedItemId(m.id)}
                      className={`text-left rounded-xl border px-3 py-2 transition cursor-pointer ${m.baseCls} ${
                        active ? 'ring-2 ring-orange-500 ring-offset-1 shadow-sm' : 'hover:brightness-97'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[19px] font-bold leading-none tracking-tight">{m.value}</span>
                        <Info className={`w-3.5 h-3.5 ${active ? 'text-orange-500' : 'opacity-45'}`} />
                      </div>
                      <div className={`mt-1 text-[11px] leading-tight ${m.subCls}`}>{m.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Definition Inspector */}
            <div className="mt-2.5 bg-white border border-slate-200 rounded-xl p-2.5 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-display font-bold text-xs text-slate-900 flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      selectedItem.group === 'hyperparam' ? 'bg-orange-500' : 'bg-teal-600'
                    }`}
                  />
                  {selectedItem.label}
                </span>
                <span className="font-mono text-[10.5px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {selectedItem.group === 'hyperparam' ? 'Hiperparámetro' : 'Métrica'} · {selectedItem.value}
                </span>
              </div>
              <p className="text-[11.5px] text-slate-700 leading-snug">{selectedItem.meaning}</p>
              <div className="mt-1 pt-1 border-t border-slate-100 text-[10.5px] font-mono text-slate-500 leading-snug">
                {selectedItem.formulaOrRole} · <span className="text-slate-700 font-sans">{selectedItem.projectContext}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive FM Inference Playground */}
        <div className="col-span-7 min-h-0">
          <FmEtaPlayground />
        </div>
      </div>
    </div>
  );
}
