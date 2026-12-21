import React, { useState, useEffect, useCallback } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Expand, Music, X } from 'lucide-react';
import { ANNUAL_DAY_YEARS, GALLERY_ITEMS, GalleryCategory, GalleryItem } from '../data/schoolData';
import { SectionOrnament } from './SchoolMark';

const FILTER_OPTIONS: GalleryCategory[] = [
  'Annual Day',
  'Temple Events',
  'Awards',
];

interface ResilientImageProps {
  item: GalleryItem;
  className?: string;
}

const GalleryMedia: React.FC<ResilientImageProps> = ({ item, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !item.imageSrc) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#FFFBE8] to-[#FDD71A]/25 flex flex-col items-center justify-center p-6 text-center">
        <Music className="w-10 h-10 text-[#6D0863] mb-3" aria-hidden="true" />
        <p className="font-serif text-lg font-bold text-[#6D0863]">{item.title}</p>
        <p className="text-xs text-[#00597A] mt-1">{item.category}</p>
      </div>
    );
  }

  return (
    <img
      src={item.imageSrc}
      alt={item.alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface GalleryCardGridProps {
  items: GalleryItem[];
  onOpenItem: (items: GalleryItem[], index: number) => void;
}

const GalleryCardGrid: React.FC<GalleryCardGridProps> = ({ items, onOpenItem }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
    {items.map((item, idx) => (
      <article
        key={item.id}
        className="group rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col"
      >
        <button
          type="button"
          onClick={() => onOpenItem(items, idx)}
          aria-label={`Open ${item.title} in lightbox`}
          className="relative aspect-[3/2] w-full overflow-hidden bg-[#2D1727] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6D0863]"
        >
          <GalleryMedia
            item={item}
            className={`w-full h-full object-cover ${item.objectPosition ?? 'object-top'} transition-transform duration-300 group-hover:scale-105`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-200 flex items-center justify-center"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFBE8]/95 text-[#6D0863] text-xs font-semibold shadow-sm">
              <Expand className="w-3.5 h-3.5" />
              <span>View Photo</span>
            </span>
          </div>
        </button>

        <div className="p-5 flex-1 flex flex-col">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A] mb-1">
            {item.year ? `${item.category} · ${item.year}` : item.category}
          </p>
          <h4 className="font-serif text-xl font-bold text-[#6D0863] mb-1.5 leading-snug">
            {item.title}
          </h4>
          <p className="text-sm text-[#333333]/85 leading-relaxed">
            {item.caption}
          </p>
        </div>
      </article>
    ))}
  </div>
);

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('Annual Day');
  const [expandedYears, setExpandedYears] = useState<number[]>([ANNUAL_DAY_YEARS[0]]);
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((items: GalleryItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || lightboxItems.length === 0) return null;
      return (prev - 1 + lightboxItems.length) % lightboxItems.length;
    });
  }, [lightboxItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || lightboxItems.length === 0) return null;
      return (prev + 1) % lightboxItems.length;
    });
  }, [lightboxItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const activeItem =
    lightboxIndex !== null && lightboxItems[lightboxIndex]
      ? lightboxItems[lightboxIndex]
      : null;

  const nonAnnualItems = GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  const allExpanded = expandedYears.length === ANNUAL_DAY_YEARS.length;

  const handleSelectYearTab = (year: number) => {
    setExpandedYears([year]);
    requestAnimationFrame(() => {
      document.getElementById(`annual-day-${year}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    });
  };

  const toggleYear = (year: number) => {
    setExpandedYears((prev) =>
      prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year]
    );
  };

  const handleToggleAllYears = () => {
    setExpandedYears(allExpanded ? [] : [...ANNUAL_DAY_YEARS]);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <SectionOrnament className="mb-3" />
            <h2
              id="gallery-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#6D0863] leading-tight mb-3"
            >
              Moments at Swaranjali
            </h2>
            <p className="text-base text-[#333333]/85 leading-relaxed">
              Highlights from our Annual Day concerts, devotional temple offerings, and student certification honors.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#FFFBE8] border border-[#E8E2D8] self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] ${
                    isSelected
                      ? 'bg-[#6D0863] text-white shadow-sm'
                      : 'text-[#333333] hover:text-[#6D0863]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Annual Day Year Tabs & Collapsible Sections */}
        {selectedCategory === 'Annual Day' ? (
          <div>
            {/* Year Tabs & Expand/Collapse All Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#E8E2D8]">
              <div
                role="tablist"
                aria-label="Select Annual Day year"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#FFFBE8] border border-[#E8E2D8] self-start"
              >
                {ANNUAL_DAY_YEARS.map((year) => {
                  const count = GALLERY_ITEMS.filter(
                    (item) => item.category === 'Annual Day' && item.year === year
                  ).length;
                  const isActiveTab =
                    expandedYears.length === 1 && expandedYears[0] === year;
                  return (
                    <button
                      key={year}
                      type="button"
                      role="tab"
                      aria-selected={isActiveTab}
                      aria-controls={`annual-day-panel-${year}`}
                      onClick={() => handleSelectYearTab(year)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors tabular-nums whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00597A] ${
                        isActiveTab
                          ? 'bg-[#00597A] text-white shadow-sm'
                          : 'text-[#333333] hover:text-[#6D0863] hover:bg-white/70'
                      }`}
                    >
                      <span>{year}</span>
                      {count > 0 && (
                        <span
                          className={`text-xs font-medium ${
                            isActiveTab ? 'text-white/85' : 'text-[#00597A]'
                          }`}
                        >
                          ({count})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleAllYears}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E8E2D8] bg-[#FFFBE8] text-xs sm:text-sm font-semibold text-[#6D0863] hover:bg-[#FDD71A]/30 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    allExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{allExpanded ? 'Collapse All' : 'Expand All'}</span>
              </button>
            </div>

            <div className="space-y-4">
              {ANNUAL_DAY_YEARS.map((year) => {
                const yearItems = GALLERY_ITEMS.filter(
                  (item) => item.category === 'Annual Day' && item.year === year
                );
                const isExpanded = expandedYears.includes(year);
                return (
                  <section
                    key={year}
                    id={`annual-day-${year}`}
                    aria-labelledby={`annual-day-heading-${year}`}
                    className="scroll-mt-24 rounded-2xl border border-[#E8E2D8] bg-white overflow-hidden shadow-sm"
                  >
                    <h3 id={`annual-day-heading-${year}`}>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`annual-day-panel-${year}`}
                        onClick={() => toggleYear(year)}
                        className={`w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6D0863] ${
                          isExpanded
                            ? 'bg-[#FFFBE8] border-b border-[#E8E2D8]'
                            : 'bg-[#FFFBE8]/60 hover:bg-[#FFFBE8]'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-serif text-2xl sm:text-3xl font-bold text-[#00597A]">
                            Annual Day {year}
                          </span>
                          <span className="text-xs sm:text-sm font-medium text-[#333333]/75 tabular-nums">
                            {yearItems.length === 0
                              ? 'Coming soon'
                              : `${yearItems.length} ${yearItems.length === 1 ? 'photo' : 'photos'}`}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#6D0863] shrink-0">
                          <span className="hidden sm:inline">
                            {isExpanded ? 'Collapse' : 'Expand'}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>

                    {isExpanded && (
                      <div
                        id={`annual-day-panel-${year}`}
                        role="region"
                        aria-labelledby={`annual-day-heading-${year}`}
                        className="p-5 sm:p-6 bg-white"
                      >
                        {yearItems.length === 0 ? (
                          <div className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] py-12 px-6 text-center">
                            <div className="w-11 h-11 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-[#6D0863] mx-auto mb-3">
                              <Music className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <p className="font-serif text-xl font-bold text-[#6D0863] mb-1">
                              Annual Day {year}
                            </p>
                            <p className="text-sm text-[#333333]/80 max-w-md mx-auto">
                              Photos from the {year} Annual Day concert will be shared here soon.
                            </p>
                          </div>
                        ) : (
                          <GalleryCardGrid items={yearItems} onOpenItem={openLightbox} />
                        )}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          </div>
        ) : nonAnnualItems.length === 0 ? (
          <div className="rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] py-16 px-6 text-center shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-[#6D0863] mx-auto mb-4">
              <Music className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#6D0863] mb-2">
              {selectedCategory}
            </h3>
            <p className="text-sm sm:text-base text-[#333333]/80 max-w-md mx-auto leading-relaxed">
              Photos for {selectedCategory} will be shared here soon.
            </p>
          </div>
        ) : (
          <GalleryCardGrid items={nonAnnualItems} onOpenItem={openLightbox} />
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-6"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#FDD71A] border-b border-[#6D0863]/15">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#6D0863]">
                <span>
                  {activeItem.year ? `${activeItem.category} ${activeItem.year}` : activeItem.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {lightboxIndex + 1} / {lightboxItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#6D0863] hover:bg-[#6D0863]/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[3/2] max-h-[68vh] w-full bg-[#1C1219] flex items-center justify-center overflow-hidden">
              <GalleryMedia
                item={activeItem}
                className="w-full h-full object-contain"
              />

              {lightboxItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FFFBE8]/95 text-[#6D0863] shadow-md hover:bg-[#FDD71A] transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#FFFBE8]/95 text-[#6D0863] shadow-md hover:bg-[#FDD71A] transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-[#E8E2D8]">
              <h3 className="font-serif text-2xl font-bold text-[#6D0863] mb-1">
                {activeItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
