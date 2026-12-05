import { SlideHeader } from '../components/deck/SlidePrimitives';
import { MiniKdsPreview } from '../components/interactive/MiniKdsPreview';

export function Slide07KdsRoles() {
  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="06 · PROTOTIPO KDS MÓVIL EN ACCIÓN"
        title="Interfaz táctil por roles diseñada para cero fricción en cocina"
        subtitle="Cada integrante visualiza únicamente las decisiones de su rol: toma sin papel, cola aislada por estación y control global en vivo."
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Role summary cards */}
        <div className="col-span-4 flex flex-col justify-between gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
            <div className="font-mono text-[11px] font-bold text-orange-600 uppercase">01 · Mozo (Salón)</div>
            <div className="font-display font-bold text-sm text-slate-900 mt-0.5">Captura digital y estado de mesa</div>
            <p className="text-xs text-slate-600 mt-1">
              Asigna mesa (libre → ocupada), platos y notas; soporta cola offline ante caídas Wi-Fi.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
            <div className="font-mono text-[11px] font-bold text-teal-700 uppercase">02 · Cocinero (Estación)</div>
            <div className="font-display font-bold text-sm text-slate-900 mt-0.5">Cola filtrada + botón único</div>
            <p className="text-xs text-slate-600 mt-1">
              Filtra por estación asignada; al pulsar «Iniciar» bloquea la tarea y al «Completar» replanifica en &lt; 120 ms.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
            <div className="font-mono text-[11px] font-bold text-slate-700 uppercase">03 · Jefe de Cocina & Admin</div>
            <div className="font-display font-bold text-sm text-slate-900 mt-0.5">FJSSP vs. FIFO, Demo y Excepciones</div>
            <p className="text-xs text-slate-600 mt-1">
              Supervisa semáforo de sincronía por mesa, aprueba excepciones (urgencia/cambio) y capacita con Modo Demo ≤ 3m.
            </p>
          </div>
        </div>

        {/* Right: Embedded Interactive KDS */}
        <div className="col-span-8 min-h-0">
          <MiniKdsPreview />
        </div>
      </div>
    </div>
  );
}
