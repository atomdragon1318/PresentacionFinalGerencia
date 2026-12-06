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
            <div className="font-mono text-[11px] font-bold text-orange-600 uppercase">01 · Mozo (Valeria / Javier)</div>
            <div className="font-display font-bold text-sm text-slate-900 mt-0.5">Captura digital y estado de mesa</div>
            <p className="text-xs text-slate-600 mt-1">
              Registra mesa, comensales, platos y observaciones; la comanda llega a cocina al instante sin papel.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
            <div className="font-mono text-[11px] font-bold text-teal-700 uppercase">02 · Cocineros (4 Estaciones SQLite)</div>
            <div className="font-display font-bold text-sm text-slate-900 mt-0.5">Lucía · Diego · Sofía · Andrés</div>
            <p className="text-xs text-slate-600 mt-1">
              Parrilla, Freidora, Plancha y Fríos/Emplatado: cada uno ve solo su cola, inicia (bloquea) y completa.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5">
            <div className="font-mono text-[11px] font-bold text-slate-700 uppercase">03 · Jefe (Gastón/Carlos), Mateo y Rosa</div>
            <div className="font-display font-bold text-sm text-slate-900 mt-0.5">Supervisión, Admin y Dueña</div>
            <p className="text-xs text-slate-600 mt-1">
              Jefe supervisa flujo global y excepciones; Mateo (Admin) y Rosa (Dueña) monitorean control operativo.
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
