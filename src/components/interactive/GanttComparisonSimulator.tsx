import { useState } from 'react';
import { Lock, Layers, Clock, ArrowRightLeft } from 'lucide-react';
import { BASELINE_REFERENCE } from '../../data/projectData';

type PlanMode = 'fifo' | 'fjssp';

interface GanttTask {
  id: string;
  table: 'M1' | 'M2' | 'M3';
  dish: string;
  station: 'Parrilla' | 'Freidora' | 'Plancha' | 'Fríos' | 'Emplatado';
  start: number;
  end: number;
  batchKey?: string;
  locked?: boolean;
}

const STATIONS: Array<GanttTask['station']> = ['Parrilla', 'Freidora', 'Plancha', 'Fríos', 'Emplatado'];

const FIFO_TASKS: GanttTask[] = [
  { id: 'f1', table: 'M1', dish: 'Bife Parrilla', station: 'Parrilla', start: 0, end: 18, locked: true },
  { id: 'f2', table: 'M1', dish: 'Papas Fritas', station: 'Freidora', start: 0, end: 6, batchKey: 'Lote Papas' },
  { id: 'f3', table: 'M1', dish: 'Ceviche', station: 'Fríos', start: 0, end: 5 },
  { id: 'f4', table: 'M1', dish: 'Emplatar M1', station: 'Emplatado', start: 18, end: 22 },
  { id: 'f5', table: 'M2', dish: 'Parrillada', station: 'Parrilla', start: 18, end: 36 },
  { id: 'f6', table: 'M2', dish: 'Tequeños', station: 'Freidora', start: 6, end: 12 },
  { id: 'f7', table: 'M2', dish: 'Lomo Salteado', station: 'Plancha', start: 0, end: 9 },
  { id: 'f8', table: 'M2', dish: 'Emplatar M2', station: 'Emplatado', start: 36, end: 40 },
  { id: 'f9', table: 'M3', dish: 'Milanesa', station: 'Freidora', start: 12, end: 21 },
  { id: 'f10', table: 'M3', dish: 'Papas Fritas', station: 'Freidora', start: 21, end: 27, batchKey: 'Lote Papas' },
  { id: 'f11', table: 'M3', dish: 'Causa', station: 'Fríos', start: 5, end: 9 },
  { id: 'f12', table: 'M3', dish: 'Emplatar M3', station: 'Emplatado', start: 27, end: 31 },
];

const FJSSP_TASKS: GanttTask[] = [
  { id: 'j1', table: 'M1', dish: 'Bife Parrilla', station: 'Parrilla', start: 0, end: 18, locked: true },
  { id: 'j2', table: 'M2', dish: 'Parrillada (Alt. Plancha)', station: 'Plancha', start: 0, end: 19 },
  { id: 'j3', table: 'M1', dish: 'Papas (Lote M1+M3)', station: 'Freidora', start: 10, end: 16, batchKey: 'Lote Papas' },
  { id: 'j4', table: 'M3', dish: 'Papas (Lote M1+M3)', station: 'Freidora', start: 10, end: 16, batchKey: 'Lote Papas' },
  { id: 'j5', table: 'M1', dish: 'Ceviche (Wave Sync)', station: 'Fríos', start: 13, end: 18 },
  { id: 'j6', table: 'M1', dish: 'Emplatar M1', station: 'Emplatado', start: 18, end: 21 },
  { id: 'j7', table: 'M2', dish: 'Lomo Salteado', station: 'Plancha', start: 19, end: 27 },
  { id: 'j8', table: 'M2', dish: 'Tequeños (Wave Sync)', station: 'Freidora', start: 20, end: 26 },
  { id: 'j9', table: 'M2', dish: 'Emplatar M2', station: 'Emplatado', start: 27, end: 30 },
  { id: 'j10', table: 'M3', dish: 'Milanesa', station: 'Freidora', start: 0, end: 9 },
  { id: 'j11', table: 'M3', dish: 'Causa (Wave Sync)', station: 'Fríos', start: 12, end: 16 },
  { id: 'j12', table: 'M3', dish: 'Emplatar M3', station: 'Emplatado', start: 16, end: 19 },
];

const TABLE_COLOR: Record<GanttTask['table'], string> = {
  M1: 'bg-orange-500 text-white border-orange-600',
  M2: 'bg-teal-600 text-white border-teal-700',
  M3: 'bg-slate-800 text-white border-slate-900',
};

export function GanttComparisonSimulator() {
  const [mode, setMode] = useState<PlanMode>('fjssp');
  const [highlightBatch, setHighlightBatch] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const tasks = mode === 'fifo' ? FIFO_TASKS : FJSSP_TASKS;
  const maxMin = 42;
  const { rushHourDemo } = BASELINE_REFERENCE;

  const hoveredTask = tasks.find((t) => t.id === hoveredId) ?? null;

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 h-full">
      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('fifo')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              mode === 'fifo' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            FIFO Tradicional (Secuencial)
          </button>
          <button
            type="button"
            onClick={() => setMode('fjssp')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              mode === 'fjssp' ? 'bg-orange-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            FJSSP + Batching + Wave Sync
          </button>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={highlightBatch}
              onChange={(e) => setHighlightBatch(e.target.checked)}
              className="accent-orange-600 rounded"
            />
            <Layers className="w-3.5 h-3.5 text-orange-600" />
            Resaltar lotes (batchKey)
          </label>
          <div className="flex items-center gap-2 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-sm bg-orange-500 inline-block" />Mesa 1</span>
            <span className="inline-flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-sm bg-teal-600 inline-block" />Mesa 2</span>
            <span className="inline-flex items-center gap-1"><i className="w-2.5 h-2.5 rounded-sm bg-slate-800 inline-block" />Mesa 3</span>
          </div>
        </div>
      </div>

      {/* Gantt Grid */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex-1 flex flex-col justify-between">
        {/* Time axis */}
        <div className="flex items-center mb-1.5 pl-24 pr-2">
          <div className="flex-1 flex justify-between font-mono text-[10px] text-slate-400">
            {[0, 7, 14, 21, 28, 35, 42].map((m) => (
              <span key={m}>{m}m</span>
            ))}
          </div>
        </div>

        <div className="space-y-2 my-auto">
          {STATIONS.map((station) => {
            const rowTasks = tasks.filter((t) => t.station === station);
            return (
              <div key={station} className="flex items-center gap-3">
                <div className="w-21 shrink-0 text-right font-mono text-[11.5px] font-semibold text-slate-700">
                  {station}
                </div>
                <div className="flex-1 h-9 bg-slate-50 border border-slate-100 rounded-lg relative overflow-hidden">
                  {rowTasks.map((task) => {
                    const leftPct = (task.start / maxMin) * 100;
                    const widthPct = Math.max(4, ((task.end - task.start) / maxMin) * 100);
                    const isBatch = Boolean(task.batchKey) && highlightBatch;
                    return (
                      <div
                        key={task.id}
                        onMouseEnter={() => setHoveredId(task.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                        className={`absolute top-1 bottom-1 rounded-md border px-1.5 flex items-center justify-between text-[10.5px] font-medium transition-all cursor-pointer ${
                          TABLE_COLOR[task.table]
                        } ${isBatch ? 'ring-2 ring-amber-400 ring-offset-1' : ''} ${
                          hoveredId && hoveredId !== task.id ? 'opacity-65' : 'opacity-100'
                        }`}
                      >
                        <span className="truncate flex items-center gap-1">
                          {task.locked && <Lock className="w-2.5 h-2.5 shrink-0" />}
                          {task.table} · {task.dish}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer inspection & real benchmark metrics */}
        <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-600 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {hoveredTask ? (
              <span>
                <strong className="text-slate-900">{hoveredTask.table} · {hoveredTask.dish}</strong> ({hoveredTask.station}):{' '}
                <span className="font-mono">{hoveredTask.start}–{hoveredTask.end} min</span>
                {hoveredTask.batchKey ? ` · ${hoveredTask.batchKey} (bono -1.5)` : ''}
                {hoveredTask.locked ? ' · Bloqueada en curso' : ''}
              </span>
            ) : (
              <span>Pasa el cursor sobre un bloque para inspeccionar ventana, lote y bloqueo.</span>
            )}
          </div>

          {/* Live Benchmark Readout from baseline-reference.md */}
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
              Dispersión mesa (43 ops):{' '}
              <strong className={mode === 'fjssp' ? 'text-teal-700' : 'text-red-600'}>
                {mode === 'fjssp' ? `${rushHourDemo.fjsspTableDispersionMin} min (-60.2%)` : `${rushHourDemo.fifoTableDispersionMin} min`}
              </strong>
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
              Makespan ref.:{' '}
              <strong>
                {mode === 'fjssp' ? `${rushHourDemo.fjsspMakespanMin} min` : `${rushHourDemo.fifoMakespanMin} min`}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
