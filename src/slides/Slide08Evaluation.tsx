import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { KpiChip, SlideHeader } from '../components/deck/SlidePrimitives';
import { EVALUATION_REPORT } from '../data/projectData';

type MetricKey = 'makespan' | 'medianWait' | 'p90Wait' | 'computeMs';

const METRIC_META: Record<MetricKey, { label: string; unit: string; note: string }> = {
  makespan: {
    label: 'Makespan promedio (min)',
    unit: 'min',
    note: 'En hora punta (119.92 vs 131.31) y lotes paralelos (114.95 vs 127.22), fm_fjssp reduce el makespan total.',
  },
  medianWait: {
    label: 'Mediana de espera de grupo (min)',
    unit: 'min',
    note: 'Trade-off detectado: FJSSP alterna entre mesas para optimizar capacidad global, elevando espera mediana vs FIFO.',
  },
  p90Wait: {
    label: 'Percentil 90 de espera (min)',
    unit: 'min',
    note: 'En lotes paralelos P90 baja ligeramente (94.18 vs 94.99); requiere ajustar prioridad hacia cierre de grupo (SPT).',
  },
  computeMs: {
    label: 'Tiempo medio de cómputo (ms)',
    unit: 'ms',
    note: 'Todas las variantes corren entre 0.58 ms y 10.60 ms, muy por debajo del presupuesto máximo de 120 ms.',
  },
};

export function Slide08Evaluation() {
  const [metric, setMetric] = useState<MetricKey>('makespan');
  const meta = METRIC_META[metric];

  const chartData = EVALUATION_REPORT.map((row) => ({
    name: row.label,
    receta_fifo: row.variants.receta_fifo[metric],
    receta_fjssp: row.variants.receta_fjssp[metric],
    fm_fifo: row.variants.fm_fifo[metric],
    fm_fjssp: row.variants.fm_fjssp[metric],
  }));

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="07 · EVIDENCIA EXPERIMENTAL Y LECTURA HONESTA"
        title="Evaluación controlada: 840 corridas en 7 escenarios"
        subtitle="30 semillas reservadas (3000..3029) × 7 escenarios × 4 variantes sobre catálogo carta-sm-2026.1 y modelo fm-v1.0."
        rightSlot={
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            {(Object.keys(METRIC_META) as MetricKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setMetric(k)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
                  metric === k ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'
                }`}
              >
                {k === 'makespan' ? 'Makespan' : k === 'medianWait' ? 'Mediana Espera' : k === 'p90Wait' ? 'P90 Espera' : 'Cómputo (ms)'}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Recharts Comparison */}
        <div className="col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col min-h-0">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs font-bold text-slate-700 uppercase">{meta.label}</span>
            <span className="font-mono text-[11px] text-slate-500">Unidades: {meta.unit}</span>
          </div>
          <div className="flex-1 min-h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 12, left: -10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 10.5, fill: '#475569' }} interval={0} angle={-10} textAnchor="end" height={45} />
                <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #CBD5E1', fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 11.5 }} />
                <Bar dataKey="receta_fifo" name="Receta + FIFO" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fm_fifo" name="FM + FIFO" fill="#0F766E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="receta_fjssp" name="Receta + FJSSP" fill="#64748B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fm_fjssp" name="FM + FJSSP" fill="#EA580C" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Honest Evidence Summary */}
        <div className="col-span-4 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-2 gap-2.5">
            <KpiChip value="840 / 840" label="Planes válidos (100%)" tone="teal" />
            <KpiChip value="≤ 10.6 ms" label="Cómputo medio (< 120 ms)" tone="dark" />
          </div>

          <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-3.5">
            <div className="flex items-center gap-1.5 font-display font-bold text-sm text-teal-950 mb-1">
              <CheckCircle2 className="w-4 h-4 text-teal-700" /> Qué demuestra el benchmark
            </div>
            <p className="text-xs text-teal-900 leading-relaxed">{meta.note}</p>
          </div>

          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-3.5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 font-display font-bold text-sm text-amber-950 mb-1">
                <AlertTriangle className="w-4 h-4 text-amber-600" /> Lectura honesta (TF &amp; Reporte)
              </div>
              <ul className="text-xs text-amber-950 space-y-1.5 leading-snug">
                <li>• En colas sintéticas saturadas (`17–77 min`), el indicador `≤ 5 min` resulta `0%` y requiere priorización SPT por cierre de grupo.</li>
                <li>• <strong>Piloto real en San Miguel pendiente:</strong> las cifras aquí mostradas corresponden a simulación controlada, no a campo vivo.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
