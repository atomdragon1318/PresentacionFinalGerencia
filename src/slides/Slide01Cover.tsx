import { ArrowRight, Cpu, Layers, Printer, Sparkles, Utensils } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export function Slide01Cover({ onStart, onOpenOverview }: { onStart: () => void; onOpenOverview: () => void }) {
  return (
    <div className="w-full h-full relative flex flex-col justify-between px-14 py-12 bg-[#0F172A] text-white overflow-hidden">
      {/* Subtle geometric accent */}
      <div className="absolute -right-24 -top-24 w-[520px] h-[520px] rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />
      <div className="absolute -left-24 -bottom-24 w-[420px] h-[420px] rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-sm bg-orange-500 inline-block" />
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-slate-300">
            {PROJECT_INFO.university} · {PROJECT_INFO.courseCode} · {PROJECT_INFO.group}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 font-mono text-[11px] text-teal-400">
            {PROJECT_INFO.location} · {PROJECT_INFO.cycle}
          </span>
        </div>
      </div>

      {/* Main Title */}
      <div className="relative z-10 max-w-5xl my-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 font-mono text-xs mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          KDS MÓVIL · COCINA FLUJO · TRABAJO FINAL
        </div>
        <h1 className="font-display text-[46px] leading-[1.1] font-extrabold tracking-[-0.025em] text-white">
          {PROJECT_INFO.fullTitle}
        </h1>
        <p className="mt-5 text-[19px] leading-relaxed text-slate-300 max-w-4xl">
          Del <span className="text-white font-semibold">«papelito en el ganchito»</span> a una plataforma móvil en tiempo real que{' '}
          <span className="text-orange-400 font-semibold">secuencia estaciones (FJSSP)</span>, agrupa lotes y{' '}
          <span className="text-teal-400 font-semibold">predice tiempos de cocción (FM 2.º orden)</span> para sincronizar cada mesa familiar.
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex items-center gap-3 no-print">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-sm shadow-lg shadow-orange-950/40 transition cursor-pointer"
          >
            Iniciar presentación <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onOpenOverview}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-sm transition cursor-pointer"
          >
            <Layers className="w-4 h-4 text-teal-400" /> Ver índice (13 láminas)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-sm transition cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Exportar PDF
          </button>
        </div>
      </div>

      {/* Bottom Team & Tech Strip */}
      <div className="relative z-10 grid grid-cols-12 gap-4 pt-6 border-t border-slate-800/90 items-end">
        <div className="col-span-8 grid grid-cols-3 gap-3">
          {PROJECT_INFO.team.map((m) => (
            <div key={m.name} className="bg-slate-900/75 border border-slate-800 rounded-xl px-3.5 py-2.5">
              <div className="font-display font-bold text-sm text-white truncate">{m.name}</div>
              <div className="text-[11.5px] text-slate-400 mt-0.5 truncate">{m.role}</div>
            </div>
          ))}
        </div>
        <div className="col-span-4 flex items-center justify-end gap-4 font-mono text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-orange-400" /> FJSSP + FM 2.º Orden
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Utensils className="w-3.5 h-3.5 text-teal-400" /> 5 Estaciones · WS &lt; 2s
          </span>
        </div>
      </div>
    </div>
  );
}
