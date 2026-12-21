import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CreditCard,
  Image as ImageIcon,
  MapPin,
  Music,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/schoolData';
import { SectionOrnament } from './SchoolMark';

interface HomeOverviewSectionProps {
  onNavigate: (pageId: string) => void;
}

const PAGE_ICONS: Record<string, React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  curriculum: Music,
  certification: Award,
  tuition: CreditCard,
  policies: Calendar,
  gallery: ImageIcon,
  blog: BookOpen,
  contact: MapPin,
};

export const HomeOverviewSection: React.FC<HomeOverviewSectionProps> = ({ onNavigate }) => {
  const directoryPages = NAV_ITEMS.filter((item) => item.id !== 'home');

  return (
    <section
      aria-labelledby="explore-pages-heading"
      className="bg-white py-16 sm:py-20 border-b border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <SectionOrnament className="mb-3" />
          <h2
            id="explore-pages-heading"
            className="font-serif text-3xl sm:text-4xl font-bold text-[#6D0863] leading-tight mb-3"
          >
            Explore Swaranjali Music School
          </h2>
          <p className="text-base text-[#333333]/85 leading-relaxed">
            Browse each dedicated page to learn about our Carnatic vocal curriculum, SAMPADA certification program, tuition schedule, policies, gallery, practice tips, and contact details.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {directoryPages.map((page, index) => {
            const Icon = PAGE_ICONS[page.id] ?? Music;
            const isContact = page.id === 'contact';
            return (
              <a
                key={page.id}
                href={page.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(page.id);
                }}
                className={`group rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] ${
                  isContact
                    ? 'bg-[#FFFBE8] border-[#6D0863]/25 sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8'
                    : 'bg-[#FFFBE8] border-[#E8E2D8]'
                }`}
              >
                <div className={isContact ? 'lg:flex lg:items-center lg:gap-5' : ''}>
                  <div
                    className={`w-11 h-11 rounded-xl border border-[#E8E2D8] bg-white flex items-center justify-center shrink-0 mb-4 ${
                      isContact ? 'lg:mb-0 text-[#6D0863]' : index % 2 === 0 ? 'text-[#6D0863]' : 'text-[#00597A]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden={true} />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#6D0863] group-hover:text-[#00597A] transition-colors mb-1.5 leading-snug">
                      {page.label}
                    </h3>
                    <p className="text-sm text-[#333333]/85 leading-relaxed max-w-2xl">
                      {page.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-5 flex items-center gap-2 text-sm font-semibold text-[#00597A] group-hover:text-[#6D0863] transition-colors whitespace-nowrap shrink-0 ${
                    isContact ? 'lg:mt-0' : ''
                  }`}
                >
                  <span>Visit Page</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
