import { useState } from 'react';
import { Check, ChefHat, Flame, Lock, Plus, RotateCcw, UtensilsCrossed } from 'lucide-react';

type RoleTab = 'mozo' | 'cocinero' | 'jefe';

interface KdsOp {
  id: string;
  table: string;
  dish: string;
  station: 'Parrilla' | 'Plancha' | 'Fríos';
  etaMin: number;
  status: 'pendiente' | 'en_curso' | 'completada';
  locked: boolean;
  traffic: 'green' | 'amber' | 'red';
}

const INITIAL_OPS: KdsOp[] = [
  { id: 'op-1', table: 'Mesa 02', dish: 'Parrillada Familiar', station: 'Parrilla', etaMin: 18, status: 'en_curso', locked: true, traffic: 'green' },
  { id: 'op-2', table: 'Mesa 02', dish: 'Ceviche Clásico', station: 'Fríos', etaMin: 5, status: 'pendiente', locked: false, traffic: 'amber' },
  { id: 'op-3', table: 'Mesa 04', dish: 'Bife Ancho', station: 'Parrilla', etaMin: 15, status: 'pendiente', locked: false, traffic: 'red' },
  { id: 'op-4', table: 'Mesa 04', dish: 'Lomo Saltado', station: 'Plancha', etaMin: 9, status: 'pendiente', locked: false, traffic: 'green' },
];

export function MiniKdsPreview() {
  const [role, setRole] = useState<RoleTab>('cocinero');
  const [ops, setOps] = useState<KdsOp[]>(INITIAL_OPS);
  const [eventSeq, setEventSeq] = useState<number>(104);
  const [exceptionStatus, setExceptionStatus] = useState<'pendiente' | 'aprobada'>('pendiente');

  const startOp = (id: string) => {
    setOps((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'en_curso', locked: true } : o)));
    setEventSeq((s) => s + 1);
  };

  const completeOp = (id: string) => {
    setOps((prev) => prev.map((o) => (o.id === id ? { ...o, status: 'completada', locked: false } : o)));
    setEventSeq((s) => s + 1);
  };

  const addSampleOrder = () => {
    const newId = `op-${ops.length + 1}`;
    setOps((prev) => [
      ...prev,
      { id: newId, table: 'Mesa 05', dish: 'Anticuchos a la Parrilla', station: 'Parrilla', etaMin: 12, status: 'pendiente', locked: false, traffic: 'amber' },
    ]);
    setEventSeq((s) => s + 1);
    setRole('cocinero');
  };

  const resetDemo = () => {
    setOps(INITIAL_OPS);
    setEventSeq(104);
    setExceptionStatus('pendiente');
  };

  const parrillaOps = ops.filter((o) => o.station === 'Parrilla' && o.status !== 'completada');

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 p-4 flex flex-col gap-3 h-full shadow-lg">
      {/* Top KDS Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/20 text-orange-400 font-mono text-[11px] font-semibold border border-orange-500/30">
            DEMO AISLADA · seq #{eventSeq}
          </span>
          <span className="text-[11px] font-mono text-teal-400">WS: OK (&lt; 2s)</span>
        </div>

        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setRole('mozo')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition ${
              role === 'mozo' ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <UtensilsCrossed className="w-3.5 h-3.5" /> Mozo (Valeria)
          </button>
          <button
            type="button"
            onClick={() => setRole('cocinero')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition ${
              role === 'cocinero' ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Flame className="w-3.5 h-3.5" /> Cocinero (Lucía · Parrilla)
          </button>
          <button
            type="button"
            onClick={() => setRole('jefe')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition ${
              role === 'jefe' ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5" /> Jefe (Gastón)
          </button>
        </div>

        <button
          type="button"
          onClick={resetDemo}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          title="Reiniciar mini-simulación"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Role Body */}
      <div className="flex-1 overflow-y-auto">
        {role === 'mozo' && (
          <div className="grid grid-cols-2 gap-3 h-full">
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 flex flex-col justify-between">
              <div>
                <div className="font-mono text-[11px] text-orange-400 uppercase mb-1">Salón · Mesa 05 (Libre)</div>
                <div className="font-display font-bold text-base">Comanda rápida de prueba</div>
                <p className="text-xs text-slate-400 mt-1">
                  Registra orden directo al motor FJSSP + FM y emite <code>STATE_UPDATED</code> sin papel.
                </p>
              </div>
              <button
                type="button"
                onClick={addSampleOrder}
                className="mt-3 w-full py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition"
              >
                <Plus className="w-4 h-4" /> Enviar Mesa 05 → Parrilla
              </button>
            </div>
            <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-3">
              <div className="font-mono text-[11px] text-slate-400 uppercase mb-2">Estado en vivo de mesas</div>
              <div className="space-y-1.5 text-xs">
                {ops.map((o) => (
                  <div key={o.id} className="flex items-center justify-between bg-slate-900/80 px-2.5 py-1.5 rounded-lg">
                    <span><strong>{o.table}</strong> · {o.dish}</span>
                    <span className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded ${
                      o.status === 'completada' ? 'bg-teal-500/20 text-teal-300' : o.status === 'en_curso' ? 'bg-orange-500/20 text-orange-300' : 'bg-slate-700 text-slate-300'
                    }`}>
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {role === 'cocinero' && (
          <div className="space-y-2.5">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>Cola aislada: <strong className="text-white">assigned_station_id = Parrilla</strong></span>
              <span className="font-mono text-[11px] text-teal-400">Single-tap UI</span>
            </div>
            {parrillaOps.length === 0 ? (
              <div className="p-6 text-center rounded-xl bg-slate-800/50 border border-slate-700 text-xs text-slate-400">
                Estación Parrilla al día. Envía una orden desde la vista Mozo o reinicia la demo.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {parrillaOps.map((op) => (
                  <div
                    key={op.id}
                    className={`rounded-xl border p-3 flex flex-col justify-between ${
                      op.locked ? 'bg-slate-800 border-orange-500/60' : 'bg-slate-800/60 border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-xs font-bold text-orange-400">{op.table}</span>
                        <span className="flex items-center gap-1 font-mono text-[11px] text-slate-300">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              op.traffic === 'red' ? 'bg-red-500' : op.traffic === 'amber' ? 'bg-amber-400' : 'bg-teal-400'
                            }`}
                          />
                          ETA {op.etaMin}m
                        </span>
                      </div>
                      <div className="font-display font-bold text-sm text-white">{op.dish}</div>
                      {op.locked && (
                        <div className="mt-1 inline-flex items-center gap-1 text-[10.5px] font-mono text-amber-300">
                          <Lock className="w-3 h-3" /> is_locked_in_progress = 1
                        </div>
                      )}
                    </div>

                    <div className="mt-3">
                      {op.status === 'pendiente' ? (
                        <button
                          type="button"
                          onClick={() => startOp(op.id)}
                          className="w-full py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold cursor-pointer transition"
                        >
                          Iniciar (Bloquea FJSSP)
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => completeOp(op.id)}
                          className="w-full py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                        >
                          <Check className="w-3.5 h-3.5" /> Completar (&lt;120ms replan)
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {role === 'jefe' && (
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3">
              <div className="font-mono text-[11px] text-teal-400 uppercase mb-1.5">Tablero Global · Sincronía</div>
              <div className="space-y-1.5 text-xs">
                {ops.map((o) => (
                  <div key={o.id} className="flex items-center justify-between bg-slate-900/70 px-2.5 py-1.5 rounded-lg">
                    <span className="truncate">{o.table} · {o.dish}</span>
                    <span className="font-mono text-[10.5px] text-slate-400">{o.station} · {o.status}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 flex flex-col justify-between">
              <div>
                <div className="font-mono text-[11px] text-orange-400 uppercase mb-1">Tab Excepciones (HU009)</div>
                <div className="text-xs font-semibold text-white">Solicitud: Urgencia · Mesa 04 (Niño en mesa)</div>
                <p className="text-[11.5px] text-slate-400 mt-1">
                  Valida <code>expectedKitchenVersion</code> y re-evalúa prioridad sin romper operaciones bloqueadas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setExceptionStatus('aprobada');
                  setEventSeq((s) => s + 1);
                }}
                disabled={exceptionStatus === 'aprobada'}
                className={`mt-3 py-2 rounded-lg text-xs font-bold cursor-pointer transition ${
                  exceptionStatus === 'aprobada'
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40'
                    : 'bg-orange-600 hover:bg-orange-500 text-white'
                }`}
              >
                {exceptionStatus === 'aprobada' ? '✓ Excepción aprobada y replanificada' : 'Aprobar Excepción (+Replan)'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
