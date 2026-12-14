import React from "react";

interface ArchitecturalRuleProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightMeta?: React.ReactNode;
}

export function ArchitecturalRule({
  index,
  eyebrow,
  title,
  subtitle,
  rightMeta,
}: ArchitecturalRuleProps) {
  return (
    <div className="border-b border-structural pb-8 pt-4 sm:pb-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="mono-tech inline-flex items-center border border-structural bg-elevated px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-brass">
            {index}
          </span>
          <span className="mono-tech text-[11px] uppercase tracking-[0.18em] text-ash">
            {eyebrow}
          </span>
        </div>
        {rightMeta ? <div className="mono-tech text-xs text-ash">{rightMeta}</div> : null}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <h2 className="display-section text-ink lg:col-span-8">{title}</h2>
        {subtitle ? (
          <p className="max-w-md text-sm leading-relaxed text-ash sm:text-base lg:col-span-4 lg:justify-self-end">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
