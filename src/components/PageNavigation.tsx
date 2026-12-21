import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/schoolData';

interface PageNavigationProps {
  currentPageId: string;
  onNavigate: (pageId: string) => void;
}

export const PageNavigation: React.FC<PageNavigationProps> = ({ currentPageId, onNavigate }) => {
  const currentIndex = NAV_ITEMS.findIndex((item) => item.id === currentPageId);
  if (currentIndex <= 0) {
    return null;
  }

  const prevPage = NAV_ITEMS[currentIndex - 1];
  const nextPage = currentIndex < NAV_ITEMS.length - 1 ? NAV_ITEMS[currentIndex + 1] : NAV_ITEMS[0];

  return (
    <div className="bg-[#FFFBE8] border-t border-[#E8E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <a
          href={prevPage.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(prevPage.id);
          }}
          className="group inline-flex items-center gap-3 rounded-xl bg-white border border-[#E8E2D8] px-5 py-3.5 text-left hover:border-[#6D0863]/40 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
        >
          <ArrowLeft className="w-4 h-4 text-[#00597A] shrink-0 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00597A]">
              Previous Page
            </span>
            <span className="font-serif text-lg font-bold text-[#6D0863]">
              {prevPage.label}
            </span>
          </div>
        </a>

        <a
          href={nextPage.path}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(nextPage.id);
          }}
          className="group inline-flex items-center justify-end gap-3 rounded-xl bg-white border border-[#E8E2D8] px-5 py-3.5 text-right hover:border-[#6D0863]/40 transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
        >
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00597A]">
              {nextPage.id === 'home' ? 'Back to' : 'Next Page'}
            </span>
            <span className="font-serif text-lg font-bold text-[#6D0863]">
              {nextPage.label}
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-[#00597A] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
