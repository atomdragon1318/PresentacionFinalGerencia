import { AlertCircle, Award, CheckCircle2, ExternalLink, Handshake, LineChart } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';

export function Slide07ValueSales() {
  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-[#0F172A] text-white relative overflow-hidden">
      <div className="absolute -right-24 -bottom-24 w-[440px] h-[440px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-24 -top-24 w-[380px] h-[380px] rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

      <SlideHeader
        eyebrow="07 · POR QUÉ SIRVE, CÓMO SE VENDE Y CIERRE FASE 1"
        title="Propuesta de valor, estrategia comercial y cierre (91 + 39 días)"
        subtitle="Italo presenta propuesta de valor, modelo comercial (sin VAN aún) y cierre; Leonardo explica la venta consultiva; Guillermo los criterios técnicos previos."
        dark
        rightSlot={
          <a
            href="https://cocina-flujo.onrender.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-mono text-[11px] font-semibold transition"
          >
            cocina-flujo.onrender.com <ExternalLink className="w-3.5 h-3.5" />
          </a>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 relative z-10">
        {/* Left: How we sell it (Leonardo + Guillermo) */}
        <div className="col-span-7 flex flex-col justify-between gap-3">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-orange-400 font-bold mb-2">
              <Handshake className="w-4 h-4" /> Leonardo · Cómo la vendemos al restaurante
            </div>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3">
                <div className="font-mono text-[10.5px] text-orange-400 font-bold">01 · DEMO REAL</div>
                <p className="text-slate-200 mt-1 leading-snug">Comanda completa con la carta y estaciones propias del local (Mozo → Cocinero → Jefe).</p>
              </div>
              <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3">
                <div className="font-mono text-[10.5px] text-teal-400 font-bold">02 · PILOTO ACOTADO</div>
                <p className="text-slate-200 mt-1 leading-snug">Capacitación por rol y acompañamiento inicial sin interrumpir el servicio.</p>
              </div>
              <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3">
                <div className="font-mono text-[10.5px] text-slate-300 font-bold">03 · FOCO EN DOLOR</div>
                <p className="text-slate-200 mt-1 leading-snug">Vender solución al desorden y espera de mesa, no solo «inteligencia artificial».</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-teal-400 font-bold mb-2">
                <LineChart className="w-4 h-4" /> Guillermo · Diagnóstico Previo y Medición de Utilidad
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="bg-slate-800/50 border border-slate-700/70 rounded-xl p-3">
                  <strong className="text-white block mb-1">Revisión previa a implementar:</strong>
                  Catálogo de platos, conectividad Wi-Fi, dispositivos compatibles y tiempos base del establecimiento.
                </div>
                <div className="bg-slate-800/50 border border-slate-700/70 rounded-xl p-3">
                  <strong className="text-white block mb-1">KPIs comparables (Antes vs. KDS):</strong>
                  Tiempo de ciclo, dispersión por mesa, errores de registro y precisión ETA (calibrado con datos reales).
                </div>
              </div>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-800 text-[11.5px] text-slate-400">
              No asumimos que una misma parametrización produce igual resultado en cualquier restaurante; se valida por local.
            </div>
          </div>
        </div>

        {/* Right: Commercial Model (No VAN yet) + Phase 1 Closure */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-orange-400 font-bold mb-2">
              <Award className="w-4 h-4" /> Italo · Modelo Comercial (Fase 1)
            </div>
            <div className="space-y-2 text-xs">
              <div className="bg-slate-800/70 border border-slate-700 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span><strong>Pago inicial:</strong> configuración del local y capacitación por rol.</span>
              </div>
              <div className="bg-slate-800/70 border border-slate-700 rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                <span><strong>Suscripción:</strong> continuidad del servicio, mantenimiento y soporte.</span>
              </div>
            </div>

            <div className="mt-3 bg-amber-500/15 border border-amber-500/40 rounded-xl p-3 text-xs text-amber-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Sin VAN ni ROI garantizado aún:</strong> Al cerrar Fase 1 sin flujos de caja comerciales validados, los precios se definirán con clientes en Fase 2. (Presupuesto de desarrollo ≠ precio al restaurante).
              </span>
            </div>
          </div>

          <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4 flex-1 flex flex-col justify-between">
            <div className="font-mono text-[11px] uppercase tracking-wider text-teal-400 font-bold">
              Cierre Ejecutivo · Situación Actual
            </div>
            <div className="space-y-1.5 text-xs text-slate-200 my-auto">
              <div className="flex justify-between"><span>Fase 1 (Desarrollo e integración):</span><strong className="font-mono text-white">91 días · S/ 51,246.72</strong></div>
              <div className="flex justify-between"><span>Fase 2 (Validación y ajustes):</span><strong className="font-mono text-amber-300">+39 días · Pendiente</strong></div>
              <div className="flex justify-between pt-1.5 border-t border-slate-700"><span>Horizonte total del proyecto:</span><strong className="font-mono text-teal-400">130 días calendario</strong></div>
            </div>
            <div className="text-[11px] text-slate-400 font-mono text-right">
              Grupo 04 · UPC 2026-2
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
