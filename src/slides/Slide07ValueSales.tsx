import { useState } from 'react';
import { AlertCircle, Award, CheckCircle2, ExternalLink, Handshake, LineChart, Moon, Sun, UtensilsCrossed } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { MiniKdsPreview } from '../components/interactive/MiniKdsPreview';

type OkamiTab = 'roles' | 'sales';

export function Slide07ValueSales() {
  const [tab, setTab] = useState<OkamiTab>('roles');
  const [shift, setShift] = useState<'almuerzo' | 'cena'>('almuerzo');

  return (
    <div className="w-full h-full px-12 py-8 flex flex-col justify-between bg-[#0F172A] text-white relative overflow-hidden">
      <div className="absolute -right-24 -bottom-24 w-[440px] h-[440px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-24 -top-24 w-[380px] h-[380px] rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

      <SlideHeader
        eyebrow="07 · @OKAMI (ITALO) · FLUJO POR ROLES (TURNOS) Y PROPUESTA DE COMPRA"
        title="Flujo de la App por Roles/Turnos y Por qué Comprarla"
        subtitle="Recorrido operativo completo en Cocina Flujo (4 estaciones en SQLite) y estrategia comercial de Fase 1 (sin VAN aún)."
        dark
        rightSlot={
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 font-mono text-[10.5px] text-orange-400 font-semibold">
              Expone: @Okami (Italo)
            </span>
            <a
              href="https://cocina-flujo.onrender.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-mono text-[11px] font-semibold transition"
            >
              cocina-flujo.onrender.com <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        }
      />

      {/* Tab Switcher */}
      <div className="relative z-10 flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setTab('roles')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
              tab === 'roles' ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <UtensilsCrossed className="w-3.5 h-3.5" /> 1. Flujo por Roles y Turnos (Demo KDS)
          </button>
          <button
            type="button"
            onClick={() => setTab('sales')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
              tab === 'sales' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Handshake className="w-3.5 h-3.5" /> 2. Por qué Deberían Comprarla y Cierre
          </button>
        </div>

        {tab === 'roles' && (
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setShift('almuerzo')}
              className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 cursor-pointer ${
                shift === 'almuerzo' ? 'bg-orange-600 text-white' : 'text-slate-400'
              }`}
            >
              <Sun className="w-3.5 h-3.5" /> Turno Almuerzo (1:00–3:30)
            </button>
            <button
              type="button"
              onClick={() => setShift('cena')}
              className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 cursor-pointer ${
                shift === 'cena' ? 'bg-teal-600 text-white' : 'text-slate-400'
              }`}
            >
              <Moon className="w-3.5 h-3.5" /> Turno Cena (7:30–10:00)
            </button>
          </div>
        )}
      </div>

      {tab === 'roles' ? (
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 relative z-10">
          <div className="col-span-4 flex flex-col justify-between gap-2.5">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3">
              <div className="font-mono text-[10.5px] font-bold text-orange-400 uppercase">01 · Mozo (Valeria / Javier)</div>
              <p className="text-xs text-slate-300 mt-1">
                Registra mesa, comensales, platos y notas en turno <strong className="text-white">{shift}</strong>. Llega directo a cocina sin papel.
              </p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3">
              <div className="font-mono text-[10.5px] font-bold text-teal-400 uppercase">02 · Cocineros (4 Estaciones SQLite)</div>
              <p className="text-xs text-slate-300 mt-1">
                <strong className="text-white">Lucía</strong> (Parrilla), <strong className="text-white">Diego</strong> (Freidora), <strong className="text-white">Sofía</strong> (Plancha) y <strong className="text-white">Andrés</strong> (Fríos/Emplatado).
              </p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3">
              <div className="font-mono text-[10.5px] font-bold text-slate-300 uppercase">03 · Jefe, Admin y Dueña</div>
              <p className="text-xs text-slate-300 mt-1">
                <strong className="text-white">Gastón/Carlos</strong> (Jefe) coordina excepciones; <strong className="text-white">Mateo</strong> (Admin) y <strong className="text-white">Rosa</strong> (Dueña) supervisan el control operativo.
              </p>
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-2xl p-3 text-[11.5px] text-slate-300">
              <strong className="text-teal-400">Nota de base entregada:</strong> Esta copia tiene 4 estaciones configuradas (el diseño teórico separa Emplatado como 5.ª).
            </div>
          </div>

          <div className="col-span-8 min-h-0">
            <MiniKdsPreview />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 relative z-10">
          <div className="col-span-7 flex flex-col justify-between gap-3">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-orange-400 font-bold mb-2">
                <Handshake className="w-4 h-4" /> Cómo la vendemos al restaurante
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3">
                  <div className="font-mono text-[10.5px] text-orange-400 font-bold">01 · DEMO CON SU CARTA</div>
                  <p className="text-slate-200 mt-1 leading-snug">Comanda completa con las estaciones y platos reales del establecimiento.</p>
                </div>
                <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3">
                  <div className="font-mono text-[10.5px] text-teal-400 font-bold">02 · PILOTO ACOTADO</div>
                  <p className="text-slate-200 mt-1 leading-snug">Capacitación por rol y acompañamiento inicial sin interrumpir el servicio.</p>
                </div>
                <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3">
                  <div className="font-mono text-[10.5px] text-slate-300 font-bold">03 · FOCO EN DOLOR</div>
                  <p className="text-slate-200 mt-1 leading-snug">Controlar qué preparar, dónde hacerlo y sincronizar la mesa (no solo vender «IA»).</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-teal-400 font-bold mb-2">
                  <LineChart className="w-4 h-4" /> Diagnóstico Previo y Medición de Utilidad
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                  <div className="bg-slate-800/50 border border-slate-700/70 rounded-xl p-3">
                    <strong className="text-white block mb-1">Antes de implementar:</strong>
                    Revisar catálogo, conectividad, dispositivos compatibles y tiempos propios del local.
                  </div>
                  <div className="bg-slate-800/50 border border-slate-700/70 rounded-xl p-3">
                    <strong className="text-white block mb-1">KPIs Antes vs. KDS:</strong>
                    Tiempo de ciclo, dispersión por mesa, errores de registro y precisión del ETA.
                  </div>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-800 text-[11.5px] text-slate-400">
                Cada restaurante se parametriza y evalúa con sus propios datos representativos.
              </div>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-orange-400 font-bold mb-2">
                <Award className="w-4 h-4" /> Modelo Comercial Propuesto (Fase 1)
              </div>
              <div className="space-y-2 text-xs">
                <div className="bg-slate-800/70 border border-slate-700 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  <span><strong>Pago inicial:</strong> configuración y capacitación por rol.</span>
                </div>
                <div className="bg-slate-800/70 border border-slate-700 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  <span><strong>Suscripción:</strong> continuidad del servicio, mantenimiento y soporte.</span>
                </div>
              </div>

              <div className="mt-3 bg-amber-500/15 border border-amber-500/40 rounded-xl p-3 text-xs text-amber-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Sin VAN ni ROI garantizado aún:</strong> Al cerrar Fase 1 sin flujos comerciales validados, precios y viabilidad se definen en Fase 2.
                </span>
              </div>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 flex-1 flex flex-col justify-between">
              <div className="font-mono text-[11px] uppercase tracking-wider text-teal-400 font-bold">
                Cierre · Horizonte 130 Días
              </div>
              <div className="space-y-1.5 text-xs text-slate-200 my-auto">
                <div className="flex justify-between"><span>Fase 1 (Desarrollo):</span><strong className="font-mono text-white">91 días · S/ 51,246.72</strong></div>
                <div className="flex justify-between"><span>Fase 2 (Validación):</span><strong className="font-mono text-amber-300">+39 días · Pendiente</strong></div>
              </div>
              <div className="text-[11px] text-slate-400 font-mono text-right">
                Grupo 04 · UPC 2026-2
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
