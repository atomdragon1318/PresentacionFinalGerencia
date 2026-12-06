import { useState } from 'react';
import { Clock, ExternalLink, Flame, Users } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { SQLITE_DISHES } from '../data/projectData';

type DemandWindow = 'valle' | 'almuerzo' | 'cena';

const WINDOWS: Record<DemandWindow, { label: string; hours: string; impact: string; waitPct: number }> = {
  valle: {
    label: 'Horario Valle',
    hours: 'Pre-servicio / media tarde',
    impact: 'Estaciones holgadas; el tiempo de orden se acerca al tiempo base de receta.',
    waitPct: 18,
  },
  almuerzo: {
    label: 'Pico Almuerzo (Lima · San Miguel)',
    hours: '1:00 p. m. – 3:30 p. m.',
    impact: 'Llegada concurrente de grupos familiares satura parrilla/freidora; crecen colas y desfase por mesa.',
    waitPct: 50,
  },
  cena: {
    label: 'Pico Cena (Lima · San Miguel)',
    hours: '7:30 p. m. – 10:00 p. m.',
    impact: 'Órdenes heterogéneas (ej. carnes + entradas); sin coordinación se alcanzan ~40 min de espera total.',
    waitPct: 55,
  },
};

export function Slide04DishTimes() {
  const [windowKey, setWindowKey] = useState<DemandWindow>('cena');
  const [selectedDish, setSelectedDish] = useState<string>('Parrillada familiar');
  const win = WINDOWS[windowKey];

  return (
    <div className="w-full h-full px-12 py-8 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="04 · TIEMPOS SQLITE, HORARIOS PUNTA Y EJEMPLO 45%"
        title="Tiempos de receta vs. espera total y ventanas de demanda"
        subtitle="La copia SQLite contiene 6 platos y 14 operaciones configuradas. El 45% (40 → 22 min) es un ejemplo ilustrativo sujeto a validación comparable."
        accentColor="teal"
        rightSlot={
          <div className="flex items-center gap-2">
            <a
              href="https://cocina-flujo.onrender.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-mono text-[11px] font-semibold transition"
            >
              cocina-flujo.onrender.com <ExternalLink className="w-3 h-3" />
            </a>
            <span className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-mono text-[10.5px] font-semibold">
              <Users className="w-3 h-3 text-teal-700" /> Italo → Guillermo → Leo
            </span>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: 6 SQLite Dishes Table */}
        <div className="col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-0">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-bold uppercase text-slate-700">
                Catálogo en SQLite (6 Platos · 14 Operaciones Base)
              </span>
              <span className="font-mono text-[10.5px] text-slate-500">Tiempos base configurados (no campo SM)</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 font-mono text-[10.5px] uppercase text-slate-600 border-b border-slate-200">
                    <th className="py-2 px-3">Plato</th>
                    <th className="py-2 px-2">Operaciones configuradas</th>
                    <th className="py-2 px-3 text-right">Suma trabajo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {SQLITE_DISHES.map((d) => {
                    const active = d.dish === selectedDish;
                    return (
                      <tr
                        key={d.dish}
                        onClick={() => setSelectedDish(d.dish)}
                        className={`cursor-pointer transition ${active ? 'bg-orange-50' : 'hover:bg-slate-50'}`}
                      >
                        <td className="py-2 px-3 font-semibold text-slate-900">{d.dish}</td>
                        <td className="py-2 px-2 text-slate-600">{d.ops}</td>
                        <td className="py-2 px-3 text-right font-mono font-bold text-slate-900">{d.totalWorkMin.toFixed(1)} min</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-2.5 bg-slate-900 text-white rounded-xl px-4 py-2.5 text-xs leading-snug">
            <strong className="text-orange-400">Ejemplo Parrillada (22 min de trabajo):</strong> Asado (12m) + Papas (7m) + Emplatado (3m). Su duración transcurrida real depende de paralelismo, precedencias y capacidad de estación.
          </div>
        </div>

        {/* Right: 45% Illustrative Example + Peak Windows in Lima/San Miguel */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          {/* Illustrative 45% Calculation */}
          <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono text-[11px] font-bold uppercase text-orange-800">
                Ejemplo Ilustrativo de Reducción (45%)
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white border border-orange-200 text-orange-900">
                40 × 0.45 = 18m ahorrados
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-2">
              <div className="bg-white border border-orange-200 rounded-xl p-2.5">
                <div className="font-mono text-[10.5px] text-slate-500">Sin coordinación (ej.)</div>
                <div className="font-mono text-2xl font-bold text-slate-900">40 min</div>
              </div>
              <div className="bg-teal-700 text-white rounded-xl p-2.5">
                <div className="font-mono text-[10.5px] text-teal-200">Con reducción 45% (ej.)</div>
                <div className="font-mono text-2xl font-bold">22 min</div>
              </div>
            </div>

            <p className="text-[11px] text-orange-950 leading-snug">
              <strong>Nota transparente:</strong> La copia SQLite actual muestra <code>7.67 min</code> tanto para FIFO como para FJSSP; demostrar el 45% requiere un experimento comparable en campo.
            </p>
          </div>

          {/* Peak Demand Windows (Leonardo) */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-slate-700">
                  <Flame className="w-3.5 h-3.5 text-orange-600" /> Ventanas de Demanda (Lima · San Miguel)
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 mb-2.5">
                {(Object.keys(WINDOWS) as DemandWindow[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setWindowKey(k)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border cursor-pointer transition ${
                      windowKey === k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {k === 'valle' ? 'Valle' : k === 'almuerzo' ? '1:00–3:30 p.m.' : '7:30–10:00 p.m.'}
                  </button>
                ))}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <span>{win.label}</span>
                  <span className="font-mono text-[11px] text-orange-600 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {win.hours}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-snug">{win.impact}</p>
                <div className="mt-2">
                  <div className="flex justify-between font-mono text-[10px] text-slate-500 mb-1">
                    <span>Saturación de cola estimada</span>
                    <strong>{win.waitPct}%</strong>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-orange-600 transition-all" style={{ width: `${win.waitPct}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 mt-2">
              La demanda varía según día, ubicación y canales (salón, recojo o delivery); se confirmará con registros del local.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
