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
      <div className="grid grid-cols-4 gap-3 mb-3">
        <KpiChip value="6 platos / 14 ops" label="Base SQLite (ej. Parrillada 22m)" tone="neutral" />
        <KpiChip value="40 → 22m (-45%)" label="Ejemplo ilustrativo (18m espera)" tone="orange" />
        <KpiChip value="120 ms / -1.5m" label="Budget replan y bono batchKey" tone="teal" />
        <KpiChip value="Límites" label="No amplía parrilla ni reemplaza registro" tone="dark" />
      </div>

      {/* Interactive Gantt Comparison */}
      <div className="flex-1 min-h-0">
        <GanttComparisonSimulator />
      </div>
    </div>
  );
}
