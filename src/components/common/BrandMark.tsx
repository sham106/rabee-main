import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ variant = 'dark', className = '' }: BrandMarkProps) {
  const isLightVariant = variant === 'light';

  return (
    <span
      className={`inline-flex items-center select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <img
        src="/assets/aistudio/rabee_logo_v2_transparent.png"
        alt="Rabee LTD"
        referrerPolicy="no-referrer"
        className={`${
          isLightVariant ? 'h-6 sm:h-7 brightness-0 invert' : 'h-7 sm:h-8'
        } w-auto object-contain`}
      />
    </span>
  );
}
