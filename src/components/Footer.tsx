import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS, SOCIAL_LINKS, SocialLink } from '../data/schoolData';
import { SchoolMark } from './SchoolMark';

const SocialIcon: React.FC<{ id: SocialLink['id'] }> = ({ id }) => {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8.5h2.85l.43-3.32H13.5V8.06c0-.96.27-1.62 1.65-1.62h1.76V3.47a23.8 23.8 0 0 0-2.57-.13c-2.54 0-4.28 1.55-4.28 4.4v2.44H7.18v3.32h2.88V22h3.44Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33ZM9.75 15.02V8.48l5.75 3.27-5.75 3.27Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.94 9.94 0 0 0-8.57 14.95L2 22l5.2-1.36A9.94 9.94 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.7-.17 1.38Z" />
        </svg>
      );
  }
};

interface FooterProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ activePage, onNavigate }) => {
  return (
    <footer className="bg-[#FDD71A] text-[#333333] border-t border-[#6D0863]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#6D0863]/20">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-3 mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] rounded-md"
            >
              <SchoolMark className="w-11 h-11 shrink-0" />
              <span className="font-serif text-2xl font-bold text-[#6D0863]">
                {CONTACT_INFO.schoolName}
              </span>
            </a>
            <p className="text-base font-semibold text-[#00597A] mb-3">
              Carnatic Vocal Lessons for Kids and Adults.
            </p>
            <p className="text-sm text-[#333333]/90 leading-relaxed max-w-md mb-5">
              Nurturing Carnatic vocal excellence, discipline, and Indian classical cultural heritage in a warm, inspiring learning environment.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3" aria-label="Social media links">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFFBE8] text-[#6D0863] border border-[#6D0863]/20 hover:bg-[#6D0863] hover:text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-xl font-bold text-[#6D0863] mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-semibold">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.id);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`transition-colors hover:text-[#6D0863] hover:underline ${
                        isActive ? 'text-[#6D0863] underline underline-offset-4' : 'text-[#333333]'
                      }`}
                    >
                      {item.footerLabel ?? item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-xl font-bold text-[#6D0863] mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm font-medium text-[#333333]">
              <li className="font-bold text-[#6D0863]">
                {CONTACT_INFO.contactPerson}
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 hover:text-[#6D0863] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#00597A] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#6D0863] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#00597A] shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-[#6D0863] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#00597A] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.fullAddress}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#6D0863]">
          <p>© 2027 Swaranjali Music School. All Rights Reserved.</p>
          <p className="text-[#00597A]">Affiliated with SAMPADA Certification Program</p>
        </div>
      </div>
    </footer>
  );
};
