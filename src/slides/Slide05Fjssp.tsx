import { KpiChip, SlideHeader } from '../components/deck/SlidePrimitives';
import { GanttComparisonSimulator } from '../components/interactive/GanttComparisonSimulator';

export function Slide05Fjssp() {
  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="04 · NÚCLEO ALGORÍTMICO I · PLANIFICACIÓN DE TALLER FLEXIBLE"
        title="FJSSP + Batching + Sincronización por Mesa"
        subtitle="Modela la cocina como un taller flexible con rutas alternativas, agrupación por ingredientes (batchKey) y ventana objetivo entre oleadas."
      />

      {/* Top algorithmic rules strip */}
      <div className="grid grid-cols-4 gap-3 mb-4">
        <KpiChip value="-1.5 min" label="Bono continuidad de lote (batchKey)" tone="orange" />
        <KpiChip value="5 min" label="Brecha objetivo entre oleadas (Entrada→Fondo)" tone="teal" />
        <KpiChip value="120 ms" label="Presupuesto máx. de replanificación" tone="dark" />
        <KpiChip value="Locked" label="Operaciones en_curso no se reasignan" tone="neutral" />
      </div>

      {/* Interactive Gantt Comparison */}
      <div className="flex-1 min-h-0">
        <GanttComparisonSimulator />
      </div>
    </div>
  );
}
