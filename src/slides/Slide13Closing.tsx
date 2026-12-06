import { useState } from 'react';
import { Award, BookOpen, CheckCircle2, Clock, PackageCheck } from 'lucide-react';
import { SlideHeader } from '../components/deck/SlidePrimitives';
import { LESSONS_LEARNED, TRANSFER_ASSETS } from '../data/projectData';

export function Slide13Closing() {
  const [activeTab, setActiveTab] = useState<'lessons' | 'transfer'>('lessons');
  const [selectedLesson, setSelectedLesson] = useState<string>('LA1');

  const lesson = LESSONS_LEARNED.find((l) => l.id === selectedLesson) ?? LESSONS_LEARNED[0]!;

  return (
    <div className="w-full h-full px-12 py-9 flex flex-col justify-between bg-[#0F172A] text-white relative overflow-hidden">
      <div className="absolute -right-20 -bottom-20 w-[420px] h-[420px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

      <SlideHeader
        eyebrow="12 · TRANSFERENCIA, CIERRE Y PROYECCIÓN"
        title="De una cola reactiva a un plan de cocina sincronizado"
        subtitle="Estado de cierre documentado con transparencia: prototipo e ingeniería completos; piloto en San Miguel y acta final pendientes."
        dark
        rightSlot={
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-700">
            <button
              type="button"
              onClick={() => setActiveTab('lessons')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                activeTab === 'lessons' ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> 6 Lecciones Aprendidas
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('transfer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition ${
                activeTab === 'transfer' ? 'bg-teal-600 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <PackageCheck className="w-3.5 h-3.5" /> Transferencia (6 Activos)
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 relative z-10">
        {/* Left: Closure Status + Academic Projection */}
        <div className="col-span-5 flex flex-col justify-between gap-3">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-teal-400 mb-2.5">
              Conciliación de Cierre (Cap. 15)
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between bg-slate-800/70 rounded-lg px-3 py-2">
                <span className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" /> App KDS, Backend/WS, FJSSP+FM y Manuales
                </span>
                <span className="font-mono text-[10.5px] text-teal-400 font-bold">APROBADO</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/70 rounded-lg px-3 py-2">
                <span className="flex items-center gap-2 text-slate-200">
                  <Clock className="w-4 h-4 text-amber-400" /> Piloto San Miguel &amp; Acta de Cierre firmada
                </span>
                <span className="font-mono text-[10.5px] text-amber-400 font-bold">PENDIENTE</span>
              </div>
              <div className="flex items-center justify-between bg-slate-800/70 rounded-lg px-3 py-2">
                <span className="text-slate-300">Fase 1 (91 días: S/ 51,246.72) + Fase 2 (+39 días)</span>
                <span className="font-mono text-[10.5px] text-slate-300">130 días</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-orange-400 mb-2">
                <Award className="w-4 h-4" /> Propuesta Comercial y Proyección
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>
                  <strong className="text-white">• Modelo Comercial Propuesto:</strong> Pago inicial por configuración y capacitación por rol + suscripción por continuidad, mantenimiento y soporte.
                </li>
                <li>
                  <strong className="text-white">• Rigor Financiero (Sin VAN aún):</strong> Al finalizar Fase 1 sin flujos comerciales validados, no se presenta VAN ni ROI garantizado; Fase 2 definirá precios con evidencia.
                </li>
                <li>
                  <strong className="text-white">• Continuidad Académica:</strong> Transición a Tesis (TP1/TP2) y validación comparable en restaurante de San Miguel.
                </li>
              </ul>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="font-mono text-xs text-slate-400">Sustentación Trabajo Final · Grupo 04</span>
              <span className="font-mono text-xs font-bold text-teal-400">UPC · 2026-2</span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Lessons Learned OR Transfer Assets */}
        <div className="col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between min-h-0">
          {activeTab === 'lessons' ? (
            <>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-orange-400 mb-2.5">
                  6 Lecciones Aprendidas Documentadas (Cap. 16)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {LESSONS_LEARNED.map((l) => {
                    const active = l.id === selectedLesson;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setSelectedLesson(l.id)}
                        className={`text-left rounded-xl p-2.5 border transition cursor-pointer ${
                          active
                            ? 'bg-orange-600/20 border-orange-500 text-white'
                            : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-500 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10.5px]">
                          <span className="text-orange-400 font-bold">{l.id}</span>
                          <span className="text-slate-400">{l.owner}</span>
                        </div>
                        <div className="font-display font-semibold text-xs mt-1 leading-snug">{l.title}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 bg-slate-950/90 border border-slate-700 rounded-xl p-3.5">
                <div className="flex items-center justify-between font-mono text-[11px] text-teal-400 mb-1">
                  <span>{lesson.id} · {lesson.category}</span>
                  <span>Autor: {lesson.owner}</span>
                </div>
                <div className="font-display font-bold text-sm text-white">{lesson.title}</div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{lesson.detail}</p>
              </div>
            </>
          ) : (
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-teal-400">
                    Plan de Transferencia Técnica y Operativa (Cap. 14)
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">Capacitación: 40 h-p (S/ 840 en plan)</span>
                </div>
                <div className="space-y-2">
                  {TRANSFER_ASSETS.map((a) => (
                    <div key={a.asset} className="bg-slate-800/70 border border-slate-700 rounded-xl px-3.5 py-2.5 grid grid-cols-12 gap-2 items-center text-xs">
                      <div className="col-span-4 font-display font-bold text-white">{a.asset}</div>
                      <div className="col-span-4 text-slate-300">{a.delivery}</div>
                      <div className="col-span-4 text-teal-300 font-mono text-[11px] text-right">{a.verification}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-800 text-xs text-slate-400 flex justify-between">
                <span>Coordinador: Italo Verona · Backend/ML: Guillermo Howard · App/Campo: Leonardo Gamboa</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
