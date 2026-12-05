import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, DollarSign, Info } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { BUDGET_DATA, EVM_DATA, PROJECT_INFO, RACI_ROWS } from '../data/projectData';

type MainTab = 'budget_raci' | 'evm';
type RoleFilter = 'all' | 'italo' | 'guillermo' | 'leonardo';

export function Slide11CostsRaci() {
  const [mainTab, setMainTab] = useState<MainTab>('budget_raci');
  const [chartView, setChartView] = useState<'breakdown' | 'phases'>('breakdown');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');

  // EVM Interactive State (relative to Direct BAC S/ 49,052.97)
  const [selectedEvmCode, setSelectedEvmCode] = useState<string>('SPI');
  const [evPct, setEvPct] = useState<number>(73); // F1-F4 + Gestión completado (~72.6% del directo)
  const [acPct, setAcPct] = useState<number>(73); // Cap. 15.4: AC = PV referencial al corte

  const bac = EVM_DATA.bacDirect; // S/ 49,052.97
  const pvAtCut = 35600; // F1-F4 + Gestión planificado al corte de operación previa al piloto

  const evmCalc = useMemo(() => {
    const ev = Number(((bac * evPct) / 100).toFixed(2));
    const ac = Number(((bac * acPct) / 100).toFixed(2));
    const spi = pvAtCut > 0 ? ev / pvAtCut : 1;
    const cpi = ac > 0 ? ev / ac : 1;
    const sv = ev - pvAtCut;
    const cv = ev - ac;
    const eac = cpi > 0 ? bac / cpi : bac;

    const curve = EVM_DATA.plannedByStage.map((row, idx) => {
      const ratio = (idx + 1) / EVM_DATA.plannedByStage.length;
      return {
        stage: row.stage,
        pv: Math.round(row.pvCum),
        ev: Math.round(ev * Math.min(1, ratio * 1.1)),
        ac: Math.round(ac * Math.min(1, ratio * 1.1)),
      };
    });

    return { ev, ac, spi, cpi, sv, cv, eac, curve };
  }, [acPct, bac, evPct]);

  const activeEvmDef = EVM_DATA.definitions.find((d) => d.code === selectedEvmCode) ?? EVM_DATA.definitions[0]!;

  const raciBadge = (code: string) => {
    const styles: Record<string, string> = {
      R: 'bg-orange-600 text-white',
      A: 'bg-slate-900 text-white',
      C: 'bg-teal-100 text-teal-800',
      I: 'bg-slate-100 text-slate-600',
    };
    return (
      <span className={`inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs font-bold ${styles[code] ?? 'bg-slate-100'}`}>
        {code}
      </span>
    );
  };

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="10 · RECURSOS, PRESUPUESTO, RACI Y VALOR GANADO"
        title="Línea Base de Costos (S/ 65,927.19), RACI y Control EVM"
        subtitle="1,740 h-h (INEI), reserva de contingencia del 12%, responsabilidades RACI y seguimiento mediante PV, EV, AC, SPI y CPI."
        accentColor="teal"
        rightSlot={
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setMainTab('budget_raci')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                mainTab === 'budget_raci' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5" /> Presupuesto y RACI
            </button>
            <button
              type="button"
              onClick={() => setMainTab('evm')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                mainTab === 'evm' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              <Activity className="w-3.5 h-3.5" /> Control EVM (PV·EV·AC·SPI·CPI)
            </button>
          </div>
        }
      />

      {mainTab === 'budget_raci' ? (
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
          {/* Left: Budget Chart & Reconciliation */}
          <div className="col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="font-mono text-xs font-bold uppercase text-slate-600">
                  Presupuesto Proyectado: S/ {BUDGET_DATA.totalPlanned.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[11.5px] text-slate-500">
                  Directo S/ 49,052.97 · Contingencia 12% S/ 5,886.36 · Admin/Util 20%
                </div>
              </div>
              <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200 text-[11px]">
                <button
                  type="button"
                  onClick={() => setChartView('breakdown')}
                  className={`px-2.5 py-1 rounded font-semibold cursor-pointer ${
                    chartView === 'breakdown' ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  Por Rubro
                </button>
                <button
                  type="button"
                  onClick={() => setChartView('phases')}
                  className={`px-2.5 py-1 rounded font-semibold cursor-pointer ${
                    chartView === 'phases' ? 'bg-teal-700 text-white' : 'text-slate-600'
                  }`}
                >
                  Por Fase
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-[230px]">
              {chartView === 'breakdown' ? (
                <div className="grid grid-cols-12 items-center h-full gap-2">
                  <div className="col-span-7 h-full min-h-[190px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={BUDGET_DATA.breakdown}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={52}
                          outerRadius={82}
                          paddingAngle={2}
                        >
                          {BUDGET_DATA.breakdown.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(val: number) => `S/ ${val.toLocaleString('es-PE', { minimumFractionDigits: 2 })}`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="col-span-5 space-y-1.5">
                    {BUDGET_DATA.breakdown.map((b) => (
                      <div key={b.name} className="text-[11.5px] flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-slate-700 truncate">
                          <i className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: b.color }} />
                          {b.name}
                        </span>
                        <strong className="font-mono text-slate-900">S/ {b.value.toLocaleString('es-PE')}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={BUDGET_DATA.byPhase} margin={{ top: 8, right: 12, left: 0, bottom: 12 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="phase" tick={{ fontSize: 10, fill: '#475569' }} interval={0} />
                    <YAxis tick={{ fontSize: 10.5, fill: '#475569' }} />
                    <Tooltip formatter={(v: number) => `S/ ${v.toLocaleString('es-PE')}`} />
                    <Bar dataKey="labor" name="Mano de obra (S/)" stackId="a" fill="#0F172A" />
                    <Bar dataKey="hwSvc" name="Hardware + Serv. (S/)" stackId="a" fill="#EA580C" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="mt-2 pt-2 border-t border-slate-200 space-y-1.5">
              <div className="grid grid-cols-3 gap-2">
                {PROJECT_INFO.team.map((t) => (
                  <div key={t.name} className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px]">
                    <div className="font-semibold text-slate-900 truncate">{t.name.split(' ')[0]} {t.name.split(' ')[1]}</div>
                    <div className="font-mono text-slate-600">{t.hours}h · S/ {t.subtotal.toLocaleString('es-PE')}</div>
                  </div>
                ))}
              </div>
              <p className="text-[10.5px] text-slate-500 leading-tight">{BUDGET_DATA.reconciliationNote}</p>
            </div>
          </div>

          {/* Right: Interactive RACI Matrix */}
          <div className="col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="font-mono text-xs font-bold uppercase text-slate-600">Matriz RACI (Entregables Clave)</span>
              <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200 text-[11px]">
                {(
                  [
                    { id: 'all', label: 'Todos' },
                    { id: 'italo', label: 'Italo (PM)' },
                    { id: 'guillermo', label: 'Guillermo (ML)' },
                    { id: 'leonardo', label: 'Leonardo (UX)' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setRoleFilter(f.id)}
                    className={`px-2 py-1 rounded font-semibold cursor-pointer ${
                      roleFilter === f.id ? 'bg-slate-900 text-white' : 'text-slate-600'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[10.5px] font-mono uppercase text-slate-600 border-b border-slate-200">
                    <th className="py-2 px-2.5">EDT</th>
                    <th className="py-2 px-2">Entregable</th>
                    <th className="py-2 px-2 text-center">Italo</th>
                    <th className="py-2 px-2 text-center">Guillermo</th>
                    <th className="py-2 px-2 text-center">Leonardo</th>
                    <th className="py-2 px-2 text-center">Chef/Admin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {RACI_ROWS.filter((r) => {
                    if (roleFilter === 'italo') return r.italo === 'R';
                    if (roleFilter === 'guillermo') return r.guillermo === 'R';
                    if (roleFilter === 'leonardo') return r.leonardo === 'R';
                    return true;
                  }).map((row) => (
                    <tr key={row.edt} className="hover:bg-slate-50">
                      <td className="py-1.5 px-2.5 font-mono text-[11px] text-slate-500">{row.edt}</td>
                      <td className="py-1.5 px-2 font-medium text-slate-800">{row.deliverable}</td>
                      <td className="py-1.5 px-2 text-center">{raciBadge(row.italo)}</td>
                      <td className="py-1.5 px-2 text-center">{raciBadge(row.guillermo)}</td>
                      <td className="py-1.5 px-2 text-center">{raciBadge(row.leonardo)}</td>
                      <td className="py-1.5 px-2 text-center">{raciBadge(row.cliente)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span><strong>R</strong> Responsable · <strong>A</strong> Aprobador · <strong>C</strong> Consultado · <strong>I</strong> Informado</span>
              <span>RBS 6.2</span>
            </div>
          </div>
        </div>
      ) : (
        /* Dedicated EVM Tab: PV, EV, AC, SPI, CPI */
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
          {/* Left: Interactive Definitions & TF Mapping */}
          <div className="col-span-5 flex flex-col justify-between gap-2.5 min-h-0">
            <div className="grid grid-cols-5 gap-1.5">
              {EVM_DATA.definitions.map((d) => {
                const active = d.code === selectedEvmCode;
                return (
                  <button
                    key={d.code}
                    type="button"
                    onClick={() => setSelectedEvmCode(d.code)}
                    className={`rounded-xl py-2.5 px-2 border text-center transition cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-orange-500 ring-2 ring-orange-500/25'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className={`font-mono text-sm font-extrabold ${active ? 'text-orange-400' : 'text-teal-700'}`}>
                      {d.code}
                    </div>
                    <div className={`text-[10px] mt-0.5 truncate ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                      {d.code === 'PV'
                        ? 'Planificado'
                        : d.code === 'EV'
                          ? 'Ganado'
                          : d.code === 'AC'
                            ? 'Costo Real'
                            : d.code === 'SPI'
                              ? 'Cronograma'
                              : 'Costos'}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detail Box for Clicked EVM Variable */}
            <div className="bg-slate-900 text-white rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-bold text-orange-400 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" /> {activeEvmDef.code} · {activeEvmDef.name}
                  </span>
                </div>
                <div className="font-mono text-xs bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-1.5 text-teal-300 my-2">
                  {activeEvmDef.formula}
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{activeEvmDef.projectLink}</p>
              </div>
            </div>

            {/* Scenario Controls */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] font-bold uppercase text-slate-600">
                    Simulador EVM sobre BAC Directo (S/ 49,052.97)
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEvPct(73);
                      setAcPct(73);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-semibold cursor-pointer"
                  >
                    Corte Cap. 15.4 (F1–F4)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEvPct(100);
                      setAcPct(100);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-semibold cursor-pointer"
                  >
                    Cierre Ideal (100%)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEvPct(73);
                      setAcPct(85);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-orange-600 text-white text-[11px] font-semibold cursor-pointer"
                  >
                    Uso Reserva 12%
                  </button>
                </div>

                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between font-mono text-[11px] text-slate-700">
                      <span>Avance físico aprobado (% EV)</span>
                      <strong>{evPct}% (S/ {evmCalc.ev.toLocaleString('es-PE')})</strong>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={100}
                      value={evPct}
                      onChange={(e) => setEvPct(Number(e.target.value))}
                      className="w-full accent-teal-600 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between font-mono text-[11px] text-slate-700">
                      <span>Costo incurrido simulado (% AC)</span>
                      <strong>{acPct}% (S/ {evmCalc.ac.toLocaleString('es-PE')})</strong>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={112}
                      value={acPct}
                      onChange={(e) => setAcPct(Number(e.target.value))}
                      className="w-full accent-orange-600 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Indices + S-Curve Chart */}
          <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
            <div className="grid grid-cols-4 gap-2.5">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="font-mono text-[10.5px] text-slate-500">PV al corte (F1–F4+Gest.)</div>
                <div className="font-mono text-lg font-bold text-slate-900 mt-0.5">S/ {pvAtCut.toLocaleString('es-PE')}</div>
              </div>
              <div className={`rounded-xl p-3 border ${evmCalc.spi >= 1 ? 'bg-teal-50 border-teal-200' : 'bg-amber-50 border-amber-200'}`}>
                <div className="font-mono text-[10.5px] text-slate-600">SPI = EV / PV</div>
                <div className={`font-mono text-lg font-bold mt-0.5 ${evmCalc.spi >= 1 ? 'text-teal-800' : 'text-amber-800'}`}>
                  {evmCalc.spi.toFixed(2)} {evmCalc.spi >= 1 ? '✓' : '⚠'}
                </div>
              </div>
              <div className={`rounded-xl p-3 border ${evmCalc.cpi >= 1 ? 'bg-teal-50 border-teal-200' : 'bg-red-50 border-red-200'}`}>
                <div className="font-mono text-[10.5px] text-slate-600">CPI = EV / AC</div>
                <div className={`font-mono text-lg font-bold mt-0.5 ${evmCalc.cpi >= 1 ? 'text-teal-800' : 'text-red-700'}`}>
                  {evmCalc.cpi.toFixed(2)} {evmCalc.cpi >= 1 ? '✓' : '⚠'}
                </div>
              </div>
              <div className="bg-slate-900 text-white rounded-xl p-3">
                <div className="font-mono text-[10.5px] text-slate-400">EAC (BAC / CPI)</div>
                <div className="font-mono text-lg font-bold text-orange-400 mt-0.5">
                  S/ {Math.round(evmCalc.eac).toLocaleString('es-PE')}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex-1 flex flex-col min-h-[250px]">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold uppercase text-slate-700">
                  Curva S Acumulada (PV · EV · AC por Fase)
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  SV: S/ {Math.round(evmCalc.sv).toLocaleString('es-PE')} · CV: S/ {Math.round(evmCalc.cv).toLocaleString('es-PE')}
                </span>
              </div>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={evmCalc.curve} margin={{ top: 8, right: 16, left: 4, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="stage" tick={{ fontSize: 10.5, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 10.5, fill: '#475569' }} />
                    <Tooltip formatter={(v: number) => `S/ ${v.toLocaleString('es-PE')}`} />
                    <Legend wrapperStyle={{ fontSize: 11.5 }} />
                    <Line type="monotone" dataKey="pv" name="PV (Planificado)" stroke="#0F172A" strokeWidth={2.5} strokeDasharray="5 5" />
                    <Line type="monotone" dataKey="ev" name="EV (Valor Ganado)" stroke="#0F766E" strokeWidth={3} />
                    <Line type="monotone" dataKey="ac" name="AC (Costo Simulado)" stroke="#EA580C" strokeWidth={2.5} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
