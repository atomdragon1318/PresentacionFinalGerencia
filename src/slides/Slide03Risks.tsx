import { useState } from 'react';
import { ShieldAlert, Users } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { RISKS_DATA } from '../data/projectData';

export function Slide03Risks() {
  const [selectedRiskId, setSelectedRiskId] = useState<string>('R03');
  const selected = RISKS_DATA.find((r) => r.id === selectedRiskId) ?? RISKS_DATA[0]!;

  return (
    <div className="w-full h-full px-12 py-8 flex flex-col justify-between bg-white">
      <SlideHeader
        eyebrow="03 · GESTIÓN DE RIESGOS Y CONTINGENCIA"
        title="Riesgos del proyecto: datos, operación, adopción y alcance"
        subtitle="Reserva de contingencia del 12% (S/ 4,575.60) preparada como respaldo preventivo; su existencia no implica gasto ejecutado."
        rightSlot={
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white font-mono text-[11px] font-semibold">
            <Users className="w-3.5 h-3.5 text-orange-400" /> Italo → Guillermo (Técnicos) → Leo (Uso/Local)
          </span>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
        {/* Left: Interactive 7 Risks */}
        <div className="col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between min-h-0">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-orange-600">
                <ShieldAlert className="w-4 h-4" /> Matriz de Riesgos (Clic para ver mitigación)
              </span>
              <span className="font-mono text-[10.5px] text-slate-500">7 Riesgos clave</span>
            </div>

            <div className="space-y-2">
              {RISKS_DATA.map((r) => {
                const active = r.id === selectedRiskId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRiskId(r.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 transition cursor-pointer ${
                      active ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`font-mono text-xs font-bold ${active ? 'text-orange-400' : 'text-orange-600'}`}>{r.id}</span>
                      <span className="text-xs font-semibold truncate">{r.title}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10.5px]">
                      <span className={`px-1.5 py-0.5 rounded ${active ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                        P:{r.prob}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded font-bold ${r.impact === 'Alto' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-600'}`}>
                        I:{r.impact}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 bg-orange-50 border border-orange-200 rounded-xl p-3">
            <div className="flex items-center justify-between font-mono text-[11px] text-orange-800 font-bold mb-1">
              <span>Mitigación {selected.id}</span>
              <span>Responsable: {selected.owner}</span>
            </div>
            <p className="text-xs text-slate-800 leading-snug">{selected.mitigation}</p>
          </div>
        </div>

        {/* Right: Role-aligned Risk Pillars from Guion */}
        <div className="col-span-6 flex flex-col justify-between gap-3">
          <div className="bg-slate-900 text-white rounded-2xl p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-teal-400 font-bold mb-2">
              Guillermo · Riesgos Técnicos (Datos, Red y Planificación)
            </div>
            <ul className="space-y-2 text-xs text-slate-200">
              <li>
                <strong className="text-white">• Representatividad de datos (FM):</strong> Identificar procedencia (240 sintéticos + 716 externos), separar train/eval y comparar vs. modelo base.
              </li>
              <li>
                <strong className="text-white">• Conectividad WebSocket:</strong> Controlar desconexiones, cola offline y evitar duplicación de comandas con idempotencia.
              </li>
              <li>
                <strong className="text-white">• Planificación segura (FJSSP):</strong> Respetar capacidad de estación y no reasignar arbitrariamente tareas <code>en_curso</code>.
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-orange-600 font-bold mb-2">
              Leonardo · Riesgos de Uso, Capacitación y Acceso al Local
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li>
                <strong className="text-slate-900">• Carga percibida en hora punta:</strong> Cada rol visualiza únicamente sus decisiones con acciones táctiles directas.
              </li>
              <li>
                <strong className="text-slate-900">• Capacitación y acceso:</strong> Inducción con una comanda completa del propio restaurante y pruebas coordinadas sin interrumpir el servicio.
              </li>
            </ul>
          </div>

          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl px-4 py-3 text-xs text-amber-950">
            <strong className="font-mono uppercase text-[11px] text-amber-900 block mb-0.5">Italo · Control de Alcance (Fase 1)</strong>
            Pagos, facturación electrónica (SUNAT) e inventarios no forman parte automática de Fase 1; cualquier solicitud se evalúa antes de incorporarla.
          </div>
        </div>
      </div>
    </div>
  );
}
