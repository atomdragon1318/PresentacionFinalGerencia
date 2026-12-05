import React from 'react';

export function SlideHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  accentColor = 'orange',
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  accentColor?: 'orange' | 'teal';
  rightSlot?: React.ReactNode;
}) {
  const barClass = accentColor === 'teal' ? 'bg-teal-600' : 'bg-orange-600';
  const eyebrowClass = dark
    ? accentColor === 'teal'
      ? 'text-teal-400'
      : 'text-orange-400'
    : accentColor === 'teal'
      ? 'text-teal-700'
      : 'text-orange-600';

  return (
    <header className="flex items-start justify-between gap-6 mb-5 shrink-0">
      <div>
        <div className="flex items-center gap-2.5 mb-2">
          <span className={`inline-block w-6 h-0.5 rounded-full ${barClass}`} />
          <span className={`font-mono text-[11px] font-semibold tracking-[0.14em] uppercase ${eyebrowClass}`}>
            {eyebrow}
          </span>
        </div>
        <h2
          className={`font-display text-[32px] leading-[1.12] font-bold tracking-[-0.02em] ${
            dark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-1.5 text-[15px] leading-snug max-w-4xl ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0 pt-1">{rightSlot}</div>}
    </header>
  );
}

export function KpiChip({
  value,
  label,
  tone = 'neutral',
}: {
  value: string;
  label: string;
  tone?: 'neutral' | 'orange' | 'teal' | 'dark';
}) {
  const toneStyles: Record<string, string> = {
    neutral: 'bg-slate-50 border-slate-200 text-slate-900',
    orange: 'bg-orange-50/80 border-orange-200 text-orange-950',
    teal: 'bg-teal-50/80 border-teal-200 text-teal-950',
    dark: 'bg-slate-900 border-slate-800 text-white',
  };

  return (
    <div className={`rounded-xl border px-3.5 py-2.5 ${toneStyles[tone]}`}>
      <div className="font-mono text-[20px] font-bold leading-none tracking-tight">{value}</div>
      <div className={`mt-1 text-[11.5px] leading-tight ${tone === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
        {label}
      </div>
    </div>
  );
}

export function SourceTag({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[10.5px] font-mono ${
        dark ? 'bg-slate-800/80 text-slate-300' : 'bg-slate-100 text-slate-600'
      }`}
    >
      {text}
    </span>
  );
}
