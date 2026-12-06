import { useState } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { KpiChip, SlideHeader } from '../components/deck/SlidePrimitives';
import { BURNDOWN_SPRINT1, USM_EPICS } from '../data/projectData';

export function Slide10UsmScrum() {
  const [filterMvp, setFilterMvp] = useState<'all' | 'mvp'>('all');
  const visibleEpics = filterMvp === 'all' ? USM_EPICS : USM_EPICS.filter((e) => e.mvp);

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="09 · ALCANCE ÁGIL Y EJECUCIÓN DE SPRINTS"
        title="User Story Mapping y Burn-down Sprint 1"
        subtitle="Matriz original: 18 HUs (89 pts) + 5 RNF + 6 RP (29 trazables). Backlog de implementación: 30 pts (Sprint 1) + 28 pts (Sprint 2)."
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: USM & MoSCoW */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-3 gap-2.5">
            <KpiChip value="89 pts" label="Matriz original (18 HUs)" tone="orange" />
            <KpiChip value="30 + 28" label="Backlog impl. (S1 + S2)" tone="dark" />
            <KpiChip value="66.67%" label="Cobertura MVP (12/18)" tone="teal" />
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-mono text-xs font-bold uppercase text-slate-600">5 Épicas del Flujo</span>
                <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setFilterMvp('all')}
                    className={`px-2 py-0.5 rounded cursor-pointer font-semibold ${
                      filterMvp === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    Todas (5)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMvp('mvp')}
                    className={`px-2 py-0.5 rounded cursor-pointer font-semibold ${
                      filterMvp === 'mvp' ? 'bg-orange-600 text-white' : 'text-slate-600'
                    }`}
                  >
                    Núcleo MVP
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {visibleEpics.map((ep) => (
                  <div key={ep.id} className="bg-white border border-slate-200 rounded-xl px-3 py-2">
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-xs text-slate-900">
                        <span className="font-mono text-orange-600 mr-1.5">{ep.id}</span>
                        {ep.name}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                          ep.mvp ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {ep.mvp ? 'MVP + R2' : 'Evaluación'}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-slate-600 mt-0.5">{ep.stories}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] text-slate-500">
              DoD estricto: <code>tsc --noEmit</code> limpio, <code>BEGIN IMMEDIATE</code> + broadcast WS, responsive ≥ 768px.
            </div>
          </div>
        </div>

        {/* Right: Sprint 1 Burn-down Chart */}
        <div className="col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="font-mono text-xs font-bold uppercase text-slate-700">
                Burn-down Chart · Sprint 1 (29/10 – 12/11/2026)
              </span>
              <div className="text-xs text-slate-500">30 puntos comprometidos (HU001–HU005 + Modo Demo HU006)</div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 font-mono text-[11px] font-semibold text-teal-800">
              Cierre Día 10: 0 pts
            </span>
          </div>

          <div className="flex-1 min-h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={BURNDOWN_SPRINT1} margin={{ top: 10, right: 16, left: -12, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis domain={[0, 32]} tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip
                  formatter={(value, name) => [`${value} pts`, name]}
                  labelFormatter={(label, payload) => {
                    const row = payload?.[0]?.payload as (typeof BURNDOWN_SPRINT1)[number] | undefined;
                    return row ? `${row.day} (${label}) — ${row.note}` : String(label);
                  }}
                  contentStyle={{ borderRadius: 12, border: '1px solid #CBD5E1', fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line
                  type="monotone"
                  dataKey="ideal"
                  name="Trayectoria Ideal"
                  stroke="#94A3B8"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  name="Puntos Restantes (Real)"
                  stroke="#EA580C"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#EA580C' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
            <span>
              <strong>Día 6 (06/11):</strong> Breve estancamiento (13 pts) por ajustes de motor FJSSP y WS; desbloqueado en Día 7.
            </span>
            <span className="font-mono text-[11px] text-slate-500">Sprint 2: 28 pts</span>
          </div>
        </div>
      </div>
    </div>
  );
}
