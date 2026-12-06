import { useState } from 'react';
import { Brain, Cpu, Database, ExternalLink, HelpCircle, Info } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { ArchitectureFlowSimulator } from '../components/interactive/ArchitectureFlowSimulator';
import { FmEtaPlayground } from '../components/interactive/FmEtaPlayground';
import { GanttComparisonSimulator } from '../components/interactive/GanttComparisonSimulator';
import { BASELINE_REFERENCE, FM_INSPECTOR_ITEMS } from '../data/projectData';

type TechTab = 'fjssp' | 'fm' | 'arch';

export function Slide06AppRoles() {
  const [tab, setTab] = useState<TechTab>('fjssp');
  const [modelVer, setModelVer] = useState<'sqlite' | 'baseline'>('sqlite');
  const [selectedItemId, setSelectedItemId] = useState<string>('r2');

  const { fmModel, fmSqliteCopy } = BASELINE_REFERENCE;
  const isSqlite = modelVer === 'sqlite';
  const selectedItem =
    FM_INSPECTOR_ITEMS.find((item) => item.id === selectedItemId) ?? FM_INSPECTOR_ITEMS[0]!;

  const hyperButtons = [
    { id: 'latentDimK', label: 'latentDimK', val: String(fmModel.config.latentDimK) },
    { id: 'maxEpochs', label: 'maxEpochs', val: String(fmModel.config.maxEpochs) },
    { id: 'regWV', label: 'regW / regV', val: `${fmModel.config.regW} / ${fmModel.config.regV}` },
    { id: 'minR2Threshold', label: 'minR²Threshold', val: String(fmModel.config.minR2Threshold) },
  ];

  const metricCards = [
    {
      id: 'r2',
      value: isSqlite ? String(fmSqliteCopy.r2) : String(fmModel.r2),
      label: isSqlite ? 'R² (meta ≥ 0.85 · falta)' : 'Coeficiente R² (≥ 0.85)',
      cls: isSqlite ? 'bg-amber-50 border-amber-200 text-amber-950' : 'bg-teal-50 border-teal-200 text-teal-950',
    },
    {
      id: 'mape',
      value: isSqlite ? `${fmSqliteCopy.mapePct}%` : `${fmModel.mapePct}%`,
      label: 'MAPE (meta < 15%)',
      cls: 'bg-orange-50 border-orange-200 text-orange-950',
    },
    {
      id: 'mae',
      value: isSqlite ? `${fmSqliteCopy.maeMin}m` : `${fmModel.maeMin}m`,
      label: isSqlite ? 'MAE SQLite (min)' : 'MAE fm-v1.0 (min)',
      cls: 'bg-white border-slate-200 text-slate-900',
    },
    {
      id: 'mae_red',
      value: isSqlite ? '240 + 716' : '-52.5%',
      label: isSqlite ? 'Sintéticos + externos' : 'Reducción MAE vs base',
      cls: 'bg-slate-900 border-slate-800 text-white',
    },
  ];

  return (
    <div className="w-full h-full px-12 py-8 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="06 · @GUILLERMO · DATASET, ALGORITMO FJSSP Y MACHINE LEARNING"
        title="Cómo funciona Cocina Flujo: FJSSP, FM (2.º Orden) y Arquitectura"
        subtitle="Explora de manera interactiva el planificador FJSSP (Gantt), el modelo predictivo Factorization Machines y la sincronización en tiempo real."
        accentColor="teal"
        rightSlot={
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 font-mono text-[10.5px] font-semibold">
              Expone: @guillermo
            </span>
            <a
              href="https://cocina-flujo.onrender.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-[10.5px] font-semibold hover:bg-slate-800"
            >
              App Live <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        }
      />

      {/* Interactive Tech Mode Switcher */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setTab('fjssp')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
              tab === 'fjssp' ? 'bg-orange-600 text-white shadow-xs' : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" /> 1. Algoritmo FJSSP + Batching (Gantt Vivo)
          </button>
          <button
            type="button"
            onClick={() => setTab('fm')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
              tab === 'fm' ? 'bg-teal-700 text-white shadow-xs' : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Brain className="w-3.5 h-3.5" /> 2. Machine Learning: FM 2.º Orden + Dataset
          </button>
          <button
            type="button"
            onClick={() => setTab('arch')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
              tab === 'arch' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Database className="w-3.5 h-3.5" /> 3. Flujo Tiempo Real (WS + Cola Offline)
          </button>
        </div>

        <div className="font-mono text-[11px] text-slate-500 hidden lg:block">
          SQLite: 6 platos · 14 ops · 4 estaciones · 240 sint. + 716 ext.
        </div>
      </div>

      {/* Tab Body */}
      <div className="flex-1 min-h-0">
        {tab === 'fjssp' && <GanttComparisonSimulator />}

        {tab === 'fm' && (
          <div className="grid grid-cols-12 gap-4 h-full min-h-0">
            {/* Left: Clickable Hyperparameters & Metrics */}
            <div className="col-span-5 flex flex-col justify-between gap-2.5 min-h-0">
              <div className="bg-slate-900 text-white rounded-2xl p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-teal-400">
                    ŷ(x) = w₀ + Σ wᵢxᵢ + Σᵢ&lt;ⱼ ⟨vᵢ, vⱼ⟩ xᵢxⱼ
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">Clic para ver qué es</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-2">
                  {hyperButtons.map((hp) => {
                    const active = selectedItemId === hp.id;
                    return (
                      <button
                        key={hp.id}
                        type="button"
                        onClick={() => setSelectedItemId(hp.id)}
                        className={`text-left px-2 py-1.5 rounded-lg border font-mono text-[10.5px] flex items-center justify-between cursor-pointer ${
                          active ? 'bg-orange-600/25 border-orange-400 text-white' : 'bg-slate-800/70 border-slate-700 text-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-1 truncate">
                          <HelpCircle className="w-3 h-3 shrink-0 text-orange-400" /> {hp.label}
                        </span>
                        <strong>{hp.val}</strong>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex-1 flex flex-col justify-between min-h-0">
                <div>
                  <div className="flex items-center justify-between mb-2">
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

                  <div className="grid grid-cols-2 gap-1.5">
                    {metricCards.map((m) => {
                      const active = selectedItemId === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSelectedItemId(m.id)}
                          className={`text-left rounded-xl border px-2.5 py-1.5 cursor-pointer ${m.cls} ${
                            active ? 'ring-2 ring-orange-500' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-base font-bold leading-none">{m.value}</span>
                            <Info className="w-3 h-3 opacity-50" />
                          </div>
                          <div className="mt-1 text-[10.5px] leading-tight opacity-85">{m.label}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-2 bg-white border border-slate-200 rounded-xl p-2.5">
                  <div className="font-display font-bold text-xs text-slate-900">
                    {selectedItem.label} ({selectedItem.value})
                  </div>
                  <p className="text-[11px] text-slate-700 leading-snug mt-0.5">{selectedItem.meaning}</p>
                  <div className="mt-1 text-[10px] font-mono text-slate-500">{selectedItem.formulaOrRole}</div>
                </div>
              </div>
            </div>

            {/* Right: Interactive FM ETA Playground */}
            <div className="col-span-7 min-h-0">
              <FmEtaPlayground />
            </div>
          </div>
        )}

        {tab === 'arch' && <ArchitectureFlowSimulator />}
      </div>
    </div>
  );
}
