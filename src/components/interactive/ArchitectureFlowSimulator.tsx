import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Cpu, Database, Smartphone, Wifi, WifiOff } from 'lucide-react';

type SimMode = 'normal' | 'offline' | 'conflict';

const MODES: Record<
  SimMode,
  {
    label: string;
    badge: string;
    badgeTone: string;
    steps: Array<{ actor: string; action: string; detail: string; status: 'ok' | 'warn' | 'err' }>;
    ackPayload: string;
  }
> = {
  normal: {
    label: 'Flujo Normal (< 2.0 s)',
    badge: 'WS · CONNECTED · < 2.0 s',
    badgeTone: 'bg-teal-50 text-teal-800 border-teal-200',
    steps: [
      { actor: '1. Tablet Mozo', action: 'POST /api/orders', detail: 'Envía comanda con clientMutationId UUID v4', status: 'ok' },
      { actor: '2. SQLite WAL', action: 'BEGIN IMMEDIATE → COMMIT', detail: 'Primera escritura gana; incrementa kitchenVersion & eventSeq', status: 'ok' },
      { actor: '3. Motor FM + FJSSP', action: 'Replanificación (< 120 ms)', detail: 'Estima ETA FM y reordena cola pendiente sin mover en_curso', status: 'ok' },
      { actor: '4. Broadcast /ws', action: 'STATE_UPDATED post-COMMIT', detail: 'Tablets reciben snapshot consistente en < 2.0 s (error < 1%)', status: 'ok' },
    ],
    ackPayload: '{ status: "accepted", kitchenVersion: 42, eventSeq: 189, computeMs: 8.4 }',
  },
  offline: {
    label: 'Caída Wi-Fi (Cola Offline)',
    badge: 'OFFLINE QUEUE · TTL 5 MIN',
    badgeTone: 'bg-amber-50 text-amber-800 border-amber-200',
    steps: [
      { actor: '1. Tablet Cocinero', action: 'Toque "Completar" sin red', detail: 'mutateWithOfflineSupport guarda mutación en cola local', status: 'warn' },
      { actor: '2. Reconexión WS', action: 'Backoff exponencial (0.5–4 s)', detail: 'Envía SYNC_REQUEST y verifica TTL (DEFAULT_OFFLINE_MAX_AGE_MS = 5 min)', status: 'warn' },
      { actor: '3. Backend Idempotente', action: 'Valida clientMutationId', detail: 'Aplica mutación si es vigente; descarta duplicados sin error', status: 'ok' },
      { actor: '4. Reconciliación', action: 'Toast + SYNC_SNAPSHOT', detail: 'Muestra flushed / expiredLabels / rejectedItems en cabecera', status: 'ok' },
    ],
    ackPayload: '{ status: "accepted", flushed: 2, expired: 0, syncSeq: 192 }',
  },
  conflict: {
    label: 'Conflicto Estructural (409)',
    badge: '409 CONFLICT · SYNC_CONFLICTS',
    badgeTone: 'bg-red-50 text-red-800 border-red-200',
    steps: [
      { actor: '1. Tablet Jefe A', action: 'Pausa estación Parrilla', detail: 'Modifica estado: kitchenVersion 42 → 43 tras COMMIT', status: 'ok' },
      { actor: '2. Tablet Jefe B', action: 'Resuelve excepción (v42)', detail: 'Envía expectedKitchenVersion = 42 (versión obsoleta)', status: 'err' },
      { actor: '3. Política Optimista', action: 'HTTP 409 Conflict', detail: 'Rechaza mutación y registra choque en tabla sync_conflicts', status: 'err' },
      { actor: '4. Auto-sanación UI', action: 'Retorna currentEntity (v43)', detail: 'Cliente sincroniza vista real sin corromper estado de cocina', status: 'ok' },
    ],
    ackPayload: '{ status: "conflict", http: 409, kitchenVersion: 43, loggedIn: "sync_conflicts" }',
  },
};

export function ArchitectureFlowSimulator() {
  const [mode, setMode] = useState<SimMode>('normal');
  const current = MODES[mode];

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col gap-3.5 h-full">
      {/* Mode selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
          {(Object.keys(MODES) as SimMode[]).map((key) => {
            const active = key === mode;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  active ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {MODES[key].label}
              </button>
            );
          })}
        </div>
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] font-semibold ${current.badgeTone}`}>
          {mode === 'offline' ? <WifiOff className="w-3.5 h-3.5" /> : mode === 'conflict' ? <AlertTriangle className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
          {current.badge}
        </span>
      </div>

      {/* Sequence Steps */}
      <div className="grid grid-cols-4 gap-3 flex-1">
        {current.steps.map((step, i) => {
          const borderTone =
            step.status === 'err'
              ? 'border-red-300 bg-red-50/70'
              : step.status === 'warn'
                ? 'border-amber-300 bg-amber-50/70'
                : 'border-slate-200 bg-white';
          const icon =
            i === 0 ? (
              <Smartphone className="w-4 h-4 text-orange-600" />
            ) : i === 1 ? (
              <Database className="w-4 h-4 text-teal-700" />
            ) : i === 2 ? (
              <Cpu className="w-4 h-4 text-slate-800" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
            );

          return (
            <div key={step.actor} className={`rounded-xl border p-3 flex flex-col justify-between ${borderTone}`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                    {step.actor}
                  </span>
                  {icon}
                </div>
                <div className="font-display font-bold text-[13.5px] text-slate-900 leading-snug">{step.action}</div>
                <p className="mt-1.5 text-[12px] text-slate-600 leading-relaxed">{step.detail}</p>
              </div>
              <div className="mt-2 pt-2 border-t border-slate-200/70 font-mono text-[10px] text-slate-500">
                Paso 0{i + 1} / 04
              </div>
            </div>
          );
        })}
      </div>

      {/* ACK JSON bar */}
      <div className="bg-slate-900 text-slate-100 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3">
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-orange-400 shrink-0">Contrato ACK</span>
        <code className="font-mono text-[11.5px] text-teal-300 truncate">{current.ackPayload}</code>
      </div>
    </div>
  );
}
