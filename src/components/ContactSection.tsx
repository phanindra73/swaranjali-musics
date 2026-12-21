import React from 'react';
import { ArrowRight, ExternalLink, Mail, MapPin, Phone, User } from 'lucide-react';
import { CONTACT_INFO } from '../data/schoolData';
import { SectionOrnament } from './SchoolMark';

interface ContactSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <SectionOrnament className="mb-3" />
          <h2
            id="contact-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#6D0863] leading-tight mb-3"
          >
            Begin Your Musical Journey With Us
          </h2>
          <p className="text-base sm:text-[17px] text-[#333333]/85 leading-relaxed">
            Reach out to inquire about class availability, student placement across levels, or SAMPADA certification preparation at {CONTACT_INFO.schoolName}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Information Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Contact Person */}
            <div className="rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-[#6D0863] mb-4">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A] mb-1">
                  Contact Person
                </p>
                <p className="font-serif text-2xl font-bold text-[#6D0863]">
                  {CONTACT_INFO.contactPerson}
                </p>
                <p className="text-sm text-[#333333]/80 mt-1">
                  {CONTACT_INFO.schoolName}
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-[#00597A] mb-4">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A] mb-1">
                  Phone
                </p>
                <p className="font-serif text-2xl font-bold text-[#6D0863] tabular-nums">
                  {CONTACT_INFO.phoneDisplay}
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00597A] text-white text-sm font-semibold hover:bg-[#00455f] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00597A]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {CONTACT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-[#6D0863] mb-4">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A] mb-1">
                  Email
                </p>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#6D0863] break-all">
                  {CONTACT_INFO.email}
                </p>
              </div>
              <div className="mt-5">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=Swaranjali%20Music%20School%20-%20Class%20Inquiry`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#6D0863] text-white text-sm font-semibold hover:bg-[#57064f] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
              </div>
            </div>

            {/* Address & Directions */}
            <div className="rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white border border-[#E8E2D8] flex items-center justify-center text-[#00597A] mb-4">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A] mb-1">
                  Location
                </p>
                <address className="not-italic font-serif text-xl font-bold text-[#6D0863] leading-snug">
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                </address>
              </div>
              <div className="mt-5">
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#00597A]/30 text-[#00597A] text-sm font-semibold hover:bg-[#00597A] hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00597A]"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Call-to-Action Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] overflow-hidden shadow-sm flex flex-col">
            <div className="h-1.5 w-full bg-[#FDD71A]" aria-hidden="true" />
            <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00597A] mb-2">
                  Admissions &amp; Inquiries
                </p>
                <h3 className="font-serif text-3xl font-bold text-[#6D0863] leading-tight mb-4">
                  Swaranjali Music School
                </h3>
                <p className="text-[15.5px] leading-[1.7] text-[#333333] mb-6">
                  Whether enrolling a young beginner in Junior Level Swaras or continuing advanced Carnatic vocal training toward certification exams, we look forward to welcoming your family.
                </p>
                <div className="rounded-xl bg-white border border-[#E8E2D8] p-4 text-sm text-[#333333] space-y-1.5 mb-8">
                  <p>
                    <strong className="text-[#6D0863]">Instructor &amp; Contact:</strong>{' '}
                    {CONTACT_INFO.contactPerson}
                  </p>
                  <p>
                    <strong className="text-[#6D0863]">Address:</strong>{' '}
                    {CONTACT_INFO.fullAddress}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=Swaranjali%20Music%20School%20-%20Enrollment%20Inquiry`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#6D0863] text-white text-sm sm:text-base font-semibold hover:bg-[#57064f] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Get in Touch</span>
                </a>

                <a
                  href="#/curriculum"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('curriculum');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#00597A] text-white text-sm sm:text-base font-semibold hover:bg-[#00455f] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00597A]"
                >
                  <span>Explore Our Classes</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
