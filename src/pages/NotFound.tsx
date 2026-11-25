import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page Not Found – RABEE');

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF8]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#E87932]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#142B45] tracking-tight">
          We could not find that page.
        </h1>
        <p className="mt-4 text-base text-[#252B33]/80 max-w-md mx-auto leading-relaxed">
          The page you requested may have been moved or does not exist. Return to the RABEE
          homepage to continue.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#FAFAF8] bg-[#142B45] hover:bg-[#0E1F33] rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#E87932]" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
