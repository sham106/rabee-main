import React from 'react';
import { Link } from 'react-router-dom';
import { QUICK_ACTIONS } from '../../data/siteContent';

const iconProps = {
  viewBox: '0 0 48 48',
  className: 'w-12 h-12 lg:w-14 lg:h-14 text-[#E30613]',
  fill: 'currentColor',
  'aria-hidden': true,
} as const;

/** Solid icons, drawn as one set so the three cards match. */
const ACTION_ICONS = {
  pickup: (
    <svg {...iconProps}>
      <path d="M17 4h10a2 2 0 0 1 2 2v1h6a3 3 0 0 1 3 3v13.2A12 12 0 0 0 24.6 41H9a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h6V6a2 2 0 0 1 2-2Z" />
      <path d="M12 16h14M12 23h10M12 30h8" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="35" cy="35" r="10" />
      <path d="m30.5 35.2 3.2 3.2 6-6.4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  business: (
    <svg {...iconProps}>
      <path d="M16 4h16v12h12v28H4V24h12Z" />
      <path
        d="M21 9h6v5h-6ZM21 19h6v5h-6ZM21 29h6v5h-6ZM9 29h6v5H9ZM33 21h6v5h-6ZM33 30h6v5h-6ZM21 38h6v6h-6Z"
        fill="#fff"
      />
    </svg>
  ),
  driver: (
    <svg {...iconProps}>
      <path d="M13.6 9h20.8a4 4 0 0 1 3.8 2.8L41.3 21A6 6 0 0 1 45 26.6V36a2 2 0 0 1-2 2h-1.5v2.5A2.5 2.5 0 0 1 39 43h-2a2.5 2.5 0 0 1-2.5-2.5V38h-21v2.5A2.5 2.5 0 0 1 11 43H9a2.5 2.5 0 0 1-2.5-2.5V38H5a2 2 0 0 1-2-2v-9.4A6 6 0 0 1 6.7 21l3.1-9.2A4 4 0 0 1 13.6 9Z" />
      <path d="M14.5 13.5h19l2.4 7H12.1Z" fill="#fff" />
      <circle cx="11.5" cy="29" r="3" fill="#fff" />
      <circle cx="36.5" cy="29" r="3" fill="#fff" />
      <path d="M19 31.5h10" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  ),
} as const;

/** Three separate cards that overlap the bottom of the hero. The middle card stands taller. */
export function QuickActions() {
  return (
    <section
      className="relative z-20 bg-[#F4F4F6] pb-10 sm:pb-14 lg:pb-16"
      aria-labelledby="quick-actions-title"
    >
      <h2 id="quick-actions-title" className="sr-only">
        What do you need today?
      </h2>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="relative -top-8 md:-top-14 -mb-8 md:-mb-14 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {QUICK_ACTIONS.map((action) => {
            const isRaised = action.id === 'business';
            return (
              <li key={action.id} className={isRaised ? 'md:-mt-6' : ''}>
                <Link
                  to={action.to}
                  className="group relative h-full flex flex-col items-center justify-center text-center px-6 py-8 lg:px-9 lg:py-10 rounded-2xl overflow-hidden bg-white ring-1 ring-[#111315]/10 shadow-[0_14px_36px_-18px_rgba(17,19,21,0.4)] hover:shadow-[0_22px_44px_-18px_rgba(17,19,21,0.5)] transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
                >
                  {isRaised && (
                    <span
                      className="absolute top-0 right-0 w-12 h-12 bg-[#E30613] [clip-path:polygon(0_0,100%_0,100%_100%)]"
                      aria-hidden="true"
                    />
                  )}
                  {ACTION_ICONS[action.id]}
                  <h3 className="mt-4 text-xl font-bold text-[#111315] leading-snug group-hover:text-[#C10510] transition-colors">
                    {action.title}
                  </h3>
                  <p className="mt-2 text-[15px] lg:text-base text-[#181B1E]/75 leading-relaxed max-w-[28ch] text-balance">
                    {action.description}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
