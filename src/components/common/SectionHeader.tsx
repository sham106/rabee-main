import React from 'react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClasses} ${className}`}>
      {kicker && (
        <p className="text-xs font-semibold tracking-[0.03em] text-[#C10510] mb-2.5">
          {kicker}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem] font-bold tracking-tight text-[#111315] leading-[1.15] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[#181B1E]/80 leading-relaxed max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
}
