import React from 'react';
import { ArrowRight, Mail, Music } from 'lucide-react';
import { SchoolMark } from './SchoolMark';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#FFFBE8] border-b border-[#E8E2D8] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#00597A]">
                Swaranjali Music School
              </span>
              <span aria-hidden="true" className="text-[#6D0863]/40">·</span>
              <span className="text-xs sm:text-sm font-medium text-[#333333]/80">
                Plano, Texas
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-serif font-bold text-[#6D0863] leading-[1.1] tracking-tight mb-4"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
            >
              Discover the Divine Beauty of Carnatic Music
            </h1>

            <p className="font-serif text-xl sm:text-2xl font-semibold text-[#00597A] mb-6">
              Carnatic Vocal Lessons for Kids and Adults
            </p>

            <div className="space-y-4 text-[15.5px] sm:text-base leading-[1.7] text-[#333333] max-w-2xl">
              <p>
                Experience the grace, richness, and timeless beauty of Carnatic music at Swaranjali Music School.
              </p>
              <p>
                Our school offers comprehensive Carnatic vocal music training for both children and adults, providing a warm, inspiring, and nurturing environment where students can discover and develop their musical potential.
              </p>
              <p>
                Beyond musical education, we encourage students to develop self-confidence, discipline, creativity, concentration, and a deep appreciation for our rich Indian cultural and spiritual heritage.
              </p>
              <p>
                With meaningful performance opportunities and continuous encouragement, we inspire every student to express their artistic abilities and experience the joy of music.
              </p>
              <p>
                Whether you are beginning your musical journey or looking to enhance your existing skills, Swaranjali welcomes you to explore the enchanting world of Carnatic vocal music.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#/curriculum"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('curriculum');
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#6D0863] text-white text-sm sm:text-base font-semibold shadow-sm hover:bg-[#57064f] transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBE8]"
              >
                <span>Explore Our Curriculum</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#00597A] text-white text-sm sm:text-base font-semibold shadow-sm hover:bg-[#00455f] transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00597A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBE8]"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Us</span>
              </a>
            </div>
          </div>

          {/* Right Visual Showcase Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden border border-[#E8E2D8] bg-white shadow-sm flex flex-col">
              <div className="relative flex-1 min-h-[280px] bg-[#FDD71A] flex items-center justify-center">
                <img
                  src="/assets/aistudio/i1_84961d94.jpeg"
                  alt="Swaranjali Music School — Carnatic Vocal Classes for Kids and Adults illustration featuring Saraswati playing the Veena"
                  className="w-full h-full object-contain object-center"
                />
              </div>

              {/* Dedicated School Identity Crest Space */}
              <div className="p-5 sm:p-6 bg-white border-t border-[#E8E2D8] flex items-center gap-4">
                <div className="shrink-0 p-1.5 rounded-xl bg-[#FFFBE8] border border-[#E8E2D8]">
                  <SchoolMark className="w-12 h-12" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-lg font-bold text-[#6D0863] leading-tight">
                    Swaranjali Music School
                  </p>
                  <p className="text-xs sm:text-sm text-[#00597A] font-medium mt-0.5">
                    Affiliated with SAMPADA Certification Program
                  </p>
                </div>
                <Music className="w-5 h-5 text-[#6D0863]/35 ml-auto shrink-0 hidden sm:block" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
