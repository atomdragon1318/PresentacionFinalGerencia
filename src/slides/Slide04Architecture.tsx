import { KpiChip, SlideHeader } from '../components/deck/SlidePrimitives';
import { ArchitectureFlowSimulator } from '../components/interactive/ArchitectureFlowSimulator';

export function Slide04Architecture() {
  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="03 · ARQUITECTURA Y CONCURRENCIA EN TIEMPO REAL"
        title="Monolito modular desacoplado con tolerancia a fallos de red"
        subtitle="Clean Architecture (infrastructure → application → domain ← shared), persistencia SQLite WAL portable a Cloudflare D1 y sincronización WebSocket."
      />

      {/* Top Architecture Layers + KPIs */}
      <div className="grid grid-cols-12 gap-4 mb-4">
        <div className="col-span-7 bg-slate-900 text-white rounded-2xl px-5 py-3.5 flex items-center justify-between gap-4">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-orange-400">
              Regla de Dependencias (CONSTRAINTS.md §1)
            </div>
            <div className="font-mono text-sm font-bold mt-1 text-slate-100">
              infrastructure/ ──▶ application/ ──▶ domain/ ◀── shared/
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Cero imports de Express, SQLite o WebSocket en <code>domain/</code> y <code>application/</code>.
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 font-mono text-[11px] text-teal-400">
              SQLite WAL ↔ D1
            </span>
          </div>
        </div>

        <div className="col-span-5 grid grid-cols-3 gap-2.5">
          <KpiChip value="< 2.0 s" label="Broadcast /ws post-COMMIT" tone="teal" />
          <KpiChip value="5 min" label="TTL Cola Offline cliente" tone="orange" />
          <KpiChip value="< 1.0%" label="Meta error pérdida eventos" tone="neutral" />
        </div>
      </div>

      {/* Interactive Flow & Resilience Simulator */}
      <div className="flex-1 min-h-0">
        <ArchitectureFlowSimulator />
      </div>
    </div>
  );
}
