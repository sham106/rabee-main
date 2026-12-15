import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../common/SafeImage';
import { QUICK_ACTIONS } from '../../data/siteContent';

/** Picture cards for the three things visitors most often come to do. */
export function QuickActions() {
  return (
    <section className="py-10 sm:py-16 bg-[#F4F4F6]" aria-labelledby="quick-actions-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="quick-actions-title"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#111315]"
        >
          What do you need today?
        </h2>
        <ul className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {QUICK_ACTIONS.map((action) => (
            <li key={action.id}>
              <Link
                to={action.to}
                className="group h-full flex flex-col rounded-2xl overflow-hidden bg-white shadow-[0_12px_32px_-20px_rgba(17,19,21,0.4)] hover:shadow-[0_22px_44px_-20px_rgba(17,19,21,0.5)] transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
              >
                <div className="aspect-[5/3] overflow-hidden">
                  <SafeImage
                    src={action.image}
                    alt={action.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex-1 flex flex-col p-5 lg:p-6">
                  <h3 className="text-xl font-bold text-[#111315] leading-snug">{action.title}</h3>
                  <p className="mt-1.5 mb-5 text-[15px] text-[#181B1E]/80">{action.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#C10510]">
                    {action.cta}
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
