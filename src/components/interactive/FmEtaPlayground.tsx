import { useMemo, useState } from 'react';
import { ShieldAlert, Sparkles } from 'lucide-react';
import { BASELINE_REFERENCE } from '../../data/projectData';

interface DishPreset {
  id: string;
  name: string;
  baseMin: number;
  linearDelta: number;
  defaultStation: string;
}

const DISHES: DishPreset[] = [
  { id: 'dish-lomo', name: 'Lomo Saltado', baseMin: 9.0, linearDelta: 0.6, defaultStation: 'Plancha / Wok' },
  { id: 'dish-parrillada', name: 'Parrillada Familiar', baseMin: 18.0, linearDelta: 1.4, defaultStation: 'Parrilla' },
  { id: 'dish-ceviche', name: 'Ceviche Clásico', baseMin: 5.5, linearDelta: -0.3, defaultStation: 'Fríos' },
  { id: 'dish-milanesa', name: 'Milanesa con Papas', baseMin: 11.0, linearDelta: 0.4, defaultStation: 'Freidora' },
];

export function FmEtaPlayground() {
  const [dishId, setDishId] = useState<string>('dish-lomo');
  const [wave, setWave] = useState<1 | 2 | 3>(2);
  const [concurrentLoad, setConcurrentLoad] = useState<number>(4);
  const [saturationPct, setSaturationPct] = useState<number>(68);
  const [isFallbackStation, setIsFallbackStation] = useState<boolean>(false);
  const [simulatedR2, setSimulatedR2] = useState<number>(BASELINE_REFERENCE.fmModel.r2);

  const dish = DISHES.find((d) => d.id === dishId) ?? DISHES[0]!;
  const isPeak = saturationPct >= 55;
  const fmReady = simulatedR2 >= BASELINE_REFERENCE.fmModel.config.minR2Threshold;

  const calc = useMemo(() => {
    const loadNorm = Math.min(2.0, concurrentLoad / 5);
    const satRatio = Math.min(1.5, saturationPct / 100);
    const linearContribution =
      dish.linearDelta +
      (wave === 2 ? 0.45 : wave === 3 ? -0.35 : 0.1) +
      loadNorm * 1.15 +
      (isFallbackStation ? 1.2 : 0);

    // 2nd-order pairwise latent interaction <v_i, v_j> * x_i * x_j
    const interactionContribution =
      loadNorm * satRatio * 2.15 +
      (isPeak ? satRatio * 0.95 : -0.25) +
      (isFallbackStation && isPeak ? 0.85 : 0);

    const fmEta = Math.max(2.5, Number((dish.baseMin + linearContribution + interactionContribution).toFixed(2)));
    const activeEta = fmReady ? fmEta : dish.baseMin;

    return {
      linearContribution: Number(linearContribution.toFixed(2)),
      interactionContribution: Number(interactionContribution.toFixed(2)),
      fmEta,
      activeEta,
    };
  }, [concurrentLoad, dish.baseMin, dish.linearDelta, fmReady, isFallbackStation, isPeak, saturationPct, wave]);

  const totalBar = Math.max(calc.activeEta, 1);
  const basePct = Math.round((dish.baseMin / totalBar) * 100);
  const linPct = fmReady ? Math.max(0, Math.round((calc.linearContribution / totalBar) * 100)) : 0;
  const interPct = fmReady ? Math.max(0, 100 - basePct - linPct) : 0;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600">
          Simulador de Inferencia FM (2.º Orden · k = 6)
        </span>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold border ${
            fmReady
              ? 'bg-teal-50 text-teal-800 border-teal-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}
        >
          {fmReady ? <Sparkles className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
          {fmReady ? `source: 'fm_v1' (R² = ${simulatedR2.toFixed(2)})` : `FALLBACK 'base' (R² = ${simulatedR2.toFixed(2)} < 0.45)`}
        </span>
      </div>

      {/* Controls Grid */}
      <div className="grid grid-cols-2 gap-3 bg-white border border-slate-200 rounded-xl p-3">
        <div>
          <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">Plato & Estación</label>
          <select
            value={dishId}
            onChange={(e) => setDishId(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800"
          >
            {DISHES.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.defaultStation} · base {d.baseMin}m)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">Oleada de Servicio</label>
          <div className="grid grid-cols-3 gap-1">
            {([1, 2, 3] as const).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWave(w)}
                className={`py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  wave === w ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {w === 1 ? 'Entrada' : w === 2 ? 'Fondo' : 'Postre'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] font-mono text-slate-600 mb-1">
            <span>Carga estación concurrente</span>
            <strong className="text-slate-900">{concurrentLoad} ops</strong>
          </div>
          <input
            type="range"
            min={0}
            max={8}
            step={1}
            value={concurrentLoad}
            onChange={(e) => setConcurrentLoad(Number(e.target.value))}
            className="w-full accent-orange-600 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-[11px] font-mono text-slate-600 mb-1">
            <span>Saturación cocina ({isPeak ? 'Hora Punta' : 'Valle'})</span>
            <strong className={isPeak ? 'text-orange-600' : 'text-teal-700'}>{saturationPct}%</strong>
          </div>
          <input
            type="range"
            min={15}
            max={95}
            step={5}
            value={saturationPct}
            onChange={(e) => setSaturationPct(Number(e.target.value))}
            className="w-full accent-orange-600 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between col-span-2 pt-1.5 border-t border-slate-100">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isFallbackStation}
              onChange={(e) => setIsFallbackStation(e.target.checked)}
              className="accent-orange-600"
            />
            Estación alternativa (penalización +1.2 min)
          </label>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-500">Probar umbral R²:</span>
            <button
              type="button"
              onClick={() => setSimulatedR2(0.9021)}
              className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer ${
                fmReady ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              0.90 (fm-v1.0)
            </button>
            <button
              type="button"
              onClick={() => setSimulatedR2(0.38)}
              className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer ${
                !fmReady ? 'bg-amber-600 text-white' : 'bg-slate-200 text-slate-700'
              }`}
            >
              0.38 (Fallback)
            </button>
          </div>
        </div>
      </div>

      {/* Breakdown & Result */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase text-slate-500">ETA Estimado Activo</div>
            <div className="font-mono text-[34px] font-bold text-slate-900 leading-none mt-1">
              {calc.activeEta.toFixed(1)} <span className="text-base font-normal text-slate-500">min</span>
            </div>
            <div className="mt-1.5 text-[11.5px] text-slate-600">
              {fmReady
                ? `Ajuste contextual dinámico: +${(calc.activeEta - dish.baseMin).toFixed(1)} min sobre receta base.`
                : 'Modo seguro activo: ignora interacciones y usa duración base de receta.'}
            </div>
          </div>

          <div className="text-right font-mono text-xs text-slate-600 space-y-1 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2">
            <div>Base receta (w₀): <strong className="text-slate-900">{dish.baseMin.toFixed(1)}m</strong></div>
            <div>Lineal (Σ wᵢxᵢ): <strong className="text-teal-700">{fmReady ? `+${calc.linearContribution}m` : '0.0m'}</strong></div>
            <div>Cruce 2.º orden (⟨vᵢ,vⱼ⟩): <strong className="text-orange-600">{fmReady ? `+${calc.interactionContribution}m` : '0.0m'}</strong></div>
          </div>
        </div>

        {/* Attribution Pills */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-slate-100 px-2.5 py-1.5 flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-600">Base w₀</span>
            <strong className="text-slate-900">{basePct}%</strong>
          </div>
          <div className="rounded-lg bg-teal-50 px-2.5 py-1.5 flex items-center justify-between text-[11px] font-mono">
            <span className="text-teal-800">Lineal</span>
            <strong className="text-teal-900">{linPct}%</strong>
          </div>
          <div className="rounded-lg bg-orange-50 px-2.5 py-1.5 flex items-center justify-between text-[11px] font-mono">
            <span className="text-orange-800">Cruce k=6</span>
            <strong className="text-orange-900">{interPct}%</strong>
          </div>
        </div>

        {/* Stacked horizontal attribution bar */}
        <div>
          <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden flex">
            <div
              className="bg-slate-800 h-full transition-all"
              style={{ width: `${(dish.baseMin / totalBar) * 100}%` }}
              title={`Base: ${dish.baseMin}m`}
            />
            {fmReady && (
              <>
                <div
                  className="bg-teal-600 h-full transition-all"
                  style={{ width: `${(Math.max(0, calc.linearContribution) / totalBar) * 100}%` }}
                  title={`Lineal: +${calc.linearContribution}m`}
                />
                <div
                  className="bg-orange-500 h-full transition-all"
                  style={{ width: `${(Math.max(0, calc.interactionContribution) / totalBar) * 100}%` }}
                  title={`2.º Orden: +${calc.interactionContribution}m`}
                />
              </>
            )}
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[10.5px] text-slate-500">
            <span>Base w₀ ({dish.baseMin}m)</span>
            <span>Términos Lineales</span>
            <span>Interacciones Latentes ⟨vᵢ, vⱼ⟩ (k=6)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
