import { useState } from 'react';
import { ExternalLink, Sun, Moon } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { MiniKdsPreview } from '../components/interactive/MiniKdsPreview';

export function Slide06AppRoles() {
  const [shift, setShift] = useState<'almuerzo' | 'cena'>('almuerzo');

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="06 · FLUJO DE LA APLICACIÓN POR ROLES Y TURNOS"
        title="Recorrido completo en Cocina Flujo (4 estaciones configuradas)"
        subtitle="Italo introduce el flujo; Leonardo conduce la demo por rol (Valeria, Lucía/Diego/Sofía/Andrés, Gastón, Mateo y Rosa); Guillermo explica FM vs FJSSP."
        accentColor="teal"
        rightSlot={
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              <button
                type="button"
                onClick={() => setShift('almuerzo')}
                className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 cursor-pointer ${
                  shift === 'almuerzo' ? 'bg-orange-600 text-white' : 'text-slate-600'
                }`}
              >
                <Sun className="w-3.5 h-3.5" /> Almuerzo (1:00–3:30)
              </button>
              <button
                type="button"
                onClick={() => setShift('cena')}
                className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 cursor-pointer ${
                  shift === 'cena' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                <Moon className="w-3.5 h-3.5" /> Cena (7:30–10:00)
              </button>
            </div>
            <a
              href="https://cocina-flujo.onrender.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white font-mono text-[11px] font-semibold transition"
            >
              Abrir App Live <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Roles + Guillermo Backend clarification */}
        <div className="col-span-4 flex flex-col justify-between gap-2.5">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <div className="font-mono text-[10.5px] font-bold text-orange-600 uppercase">01 · Mozo (Valeria / Javier)</div>
            <p className="text-xs text-slate-700 mt-1">
              Registra mesa, comensales, platos y notas en turno <strong>{shift}</strong>. Llega directo a cocina sin papel.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <div className="font-mono text-[10.5px] font-bold text-teal-700 uppercase">02 · Cocineros (4 Estaciones SQLite)</div>
            <p className="text-xs text-slate-700 mt-1">
              <strong>Lucía</strong> (Parrilla), <strong>Diego</strong> (Freidora), <strong>Sofía</strong> (Plancha) y <strong>Andrés</strong> (Fríos/Emplatado).
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <div className="font-mono text-[10.5px] font-bold text-slate-800 uppercase">03 · Jefe, Admin y Dueña</div>
            <p className="text-xs text-slate-700 mt-1">
              <strong>Gastón/Carlos</strong> (Jefe) coordina excepciones; <strong>Mateo</strong> (Admin) y <strong>Rosa</strong> (Dueña) supervisan control operativo.
            </p>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-3.5">
            <div className="font-mono text-[10.5px] text-teal-400 font-bold uppercase mb-1">Guillermo · Motor Backend</div>
            <p className="text-[11.5px] text-slate-300 leading-snug">
              <strong>FM</strong> estima duración contextual; <strong>FJSSP</strong> secuencia operaciones conservando las tareas <code>en_curso</code> bloqueadas. (La copia SQLite usa 4 estaciones; diseño teórico separa Emplatado como 5.ª).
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
