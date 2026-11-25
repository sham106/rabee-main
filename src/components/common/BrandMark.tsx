import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ variant = 'dark', className = '' }: BrandMarkProps) {
  const textColor = variant === 'light' ? 'text-[#FAFAF8]' : 'text-[#142B45]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 font-display font-bold tracking-[0.14em] text-lg uppercase select-none whitespace-nowrap shrink-0 ${textColor} ${className}`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="17"
          height="17"
          rx="2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M6 13.5L13.5 6M13.5 6H8.5M13.5 6V11"
          stroke="#E87932"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <span>RABEE</span>
    </span>
  );
}
