import React from 'react';
import { Award, GraduationCap, ShieldCheck } from 'lucide-react';
import { SectionOrnament } from './SchoolMark';

const CertificateIllustration: React.FC = () => (
  <svg
    viewBox="0 0 360 250"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto max-w-[340px] mx-auto"
    aria-hidden="true"
  >
    {/* Parchment Frame */}
    <rect x="12" y="12" width="336" height="226" rx="12" fill="#FFFFFF" stroke="#E8E2D8" strokeWidth="2" />
    <rect x="24" y="24" width="312" height="202" rx="8" fill="#FFFBE8" stroke="#FDD71A" strokeWidth="1.5" />
    <rect x="30" y="30" width="300" height="190" rx="5" stroke="#6D0863" strokeOpacity="0.25" strokeWidth="1" />

    {/* Top Ornamental Arch */}
    <path d="M135 52C150 42 210 42 225 52" stroke="#6D0863" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="180" cy="46" r="4" fill="#FDD71A" stroke="#6D0863" strokeWidth="1.2" />

    {/* Stylized Certificate Text Lines */}
    <rect x="108" y="68" width="144" height="8" rx="4" fill="#6D0863" fillOpacity="0.85" />
    <rect x="130" y="84" width="100" height="5" rx="2.5" fill="#00597A" fillOpacity="0.7" />
    <line x1="76" y1="106" x2="284" y2="106" stroke="#E8E2D8" strokeWidth="1.2" />
    <rect x="64" y="120" width="232" height="5" rx="2.5" fill="#333333" fillOpacity="0.22" />
    <rect x="82" y="133" width="196" height="5" rx="2.5" fill="#333333" fillOpacity="0.22" />
    <rect x="104" y="146" width="152" height="5" rx="2.5" fill="#333333" fillOpacity="0.18" />

    {/* Signature Lines & Academic Seal */}
    <line x1="64" y1="192" x2="136" y2="192" stroke="#00597A" strokeOpacity="0.45" strokeWidth="1.2" />
    <rect x="74" y="198" width="52" height="4" rx="2" fill="#00597A" fillOpacity="0.35" />

    {/* Gold Seal Ribbon */}
    <path d="M254 185L247 216L260 209L272 216L266 185" fill="#6D0863" fillOpacity="0.85" />
    <circle cx="260" cy="176" r="18" fill="#FDD71A" stroke="#6D0863" strokeWidth="1.6" />
    <circle cx="260" cy="176" r="12" stroke="#6D0863" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M254 176L258.5 180.5L267 171.5" stroke="#6D0863" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CertificationSection: React.FC = () => {
  return (
    <section
      id="certification"
      aria-labelledby="certification-heading"
      className="bg-[#FFFBE8] py-16 sm:py-20 lg:py-24 border-b border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Narrative Content */}
          <div className="lg:col-span-7">
            <SectionOrnament className="mb-3" />
            <h2
              id="certification-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#6D0863] leading-tight mb-5"
            >
              Affiliation &amp; Certification Program
            </h2>

            <div className="space-y-4 text-[15.5px] sm:text-base leading-[1.7] text-[#333333] max-w-2xl">
              <p>
                Swaranjali Music School is affiliated with <strong className="font-semibold text-[#6D0863]">SAMPADA</strong>, offering a structured certification program with four different levels of examinations.
              </p>
              <p>
                Upon successful completion of each level, students will receive certificates from <strong className="font-semibold text-[#00597A]">Sri Potti Sreeramulu Telugu University</strong>, with the corresponding credits mentioned on their certificates.
              </p>
              <p>
                These certifications recognize students&apos; musical accomplishments, dedication, and consistent learning. They can also strengthen students&apos; extracurricular profiles and support their future college application journey.
              </p>
              <p className="text-sm text-[#333333]/85 pt-2 border-t border-[#E8E2D8]">
                Acceptance of academic credits depends on the individual college or university&apos;s policies.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white border border-[#E8E2D8] p-4 flex items-start gap-3">
                <Award className="w-5 h-5 text-[#6D0863] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#6D0863]">SAMPADA Affiliation</p>
                  <p className="text-xs text-[#333333]/80 mt-0.5 leading-relaxed">
                    Four structured examination levels guided by formal syllabus milestones.
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-white border border-[#E8E2D8] p-4 flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#00597A] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#00597A]">University Credit Recognition</p>
                  <p className="text-xs text-[#333333]/80 mt-0.5 leading-relaxed">
                    Certificates issued by Sri Potti Sreeramulu Telugu University with earned credits noted.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Certificate Graphic Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-[#E8E2D8] p-6 sm:p-8 shadow-sm text-center">
              <CertificateIllustration />
              <div className="mt-5 pt-4 border-t border-[#E8E2D8] flex items-center justify-center gap-2 text-xs font-medium text-[#00597A]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Recognizing Musical Accomplishment &amp; Academic Dedication</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
