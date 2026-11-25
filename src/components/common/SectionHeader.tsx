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
        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E87932] mb-3">
          {kicker}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem] font-semibold tracking-tight text-[#142B45] leading-[1.18] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-[#252B33]/80 leading-relaxed max-w-[65ch]">
          {description}
        </p>
      )}
    </div>
  );
}
