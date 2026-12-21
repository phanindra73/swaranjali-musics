import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Clock, Music2, RefreshCw, UserCheck } from 'lucide-react';
import { SectionOrnament } from './SchoolMark';

export const PoliciesSection: React.FC = () => {
  const [concertDetailsExpanded, setConcertDetailsExpanded] = useState(true);

  return (
    <section
      id="policies"
      aria-labelledby="policies-heading"
      className="bg-[#FFFBE8] py-16 sm:py-20 lg:py-24 border-b border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <SectionOrnament className="mb-3" />
          <h2
            id="policies-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#6D0863] leading-tight mb-3"
          >
            School Policies &amp; Holidays
          </h2>
          <p className="text-base text-[#333333]/85 leading-relaxed">
            Clear scheduling, attendance, holiday, and annual concert guidelines designed to support consistent musical growth throughout the year.
          </p>
        </div>

        {/* A. Dress Code & Personal Grooming */}
        <article className="rounded-2xl bg-white border border-[#E8E2D8] overflow-hidden shadow-sm mb-8">
          <div className="h-1.5 w-full bg-[#FDD71A]" aria-hidden="true" />
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2.5 mb-2 text-[#00597A]">
              <UserCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.12em]">Section A</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#00597A] mb-3">
              Dress Code &amp; Personal Grooming
            </h3>
            <p className="text-[15.5px] leading-[1.7] text-[#333333] max-w-4xl mb-6">
              All students are expected to maintain a neat, modest, and traditional appearance while attending music classes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <div className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                <h4 className="font-serif text-xl font-bold text-[#6D0863] mb-2">
                  Girls
                </h4>
                <p className="text-[15px] leading-relaxed text-[#333333]">
                  Churidars or below-the-knee-length frocks with sleeves are acceptable. Girls should wear a visible bindi, brush their hair neatly, and tie it back or secure it with a hair clip.
                </p>
              </div>

              <div className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                <h4 className="font-serif text-xl font-bold text-[#6D0863] mb-2">
                  Boys
                </h4>
                <p className="text-[15px] leading-relaxed text-[#333333]">
                  Kurtas with pajamas or shirts with pants are acceptable. Students should maintain a neat and well-groomed appearance.
                </p>
              </div>
            </div>

            <p className="pt-5 border-t border-[#E8E2D8] text-[15px] leading-relaxed font-medium text-[#00597A]">
              Following the dress code reflects discipline, respect for our cultural traditions, and the devotional learning environment of Swaranjali Music School.
            </p>
          </div>
        </article>

        {/* B. School Holidays */}
        <article className="rounded-2xl bg-white border border-[#E8E2D8] overflow-hidden shadow-sm mb-8">
          <div className="h-1.5 w-full bg-[#00597A]" aria-hidden="true" />
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2.5 mb-2 text-[#00597A]">
              <Calendar className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.12em]">Section B</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#00597A] mb-6">
              School Holidays
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-[15px] leading-relaxed text-[#333333]">
              <li className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-4">
                <span className="font-semibold text-[#6D0863] block mb-0.5">November</span>
                Thanksgiving Break – 1 week.
              </li>
              <li className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-4">
                <span className="font-semibold text-[#6D0863] block mb-0.5">December</span>
                Winter Break – 10 days.
              </li>
              <li className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-4">
                <span className="font-semibold text-[#6D0863] block mb-0.5">Annual Day</span>
                No School after Annual Day.
              </li>
            </ul>

            <div className="pt-7 border-t border-[#E8E2D8]">
              <h4 className="font-serif text-2xl font-bold text-[#6D0863] mb-5">
                Summer Classes, Vacation &amp; Tuition Policy
              </h4>

              <ol className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                <li className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                  <span className="font-semibold text-[#6D0863] block mb-1.5">
                    1. Summer Classes
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#333333]">
                    Swaranjali Music School does not have a scheduled summer break. Regular classes will continue throughout the summer to maintain consistency in learning, complete the syllabus, and prepare students for upcoming concerts and musical events.
                  </p>
                </li>
                <li className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                  <span className="font-semibold text-[#6D0863] block mb-1.5">
                    2. Vacation and Travel
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#333333]">
                    Students traveling during vacations are encouraged to attend classes virtually whenever possible. If virtual attendance is not feasible, students may attend classes at alternative timings suggested by the teacher upon their return, subject to availability.
                  </p>
                </li>
                <li className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                  <span className="font-semibold text-[#6D0863] block mb-1.5">
                    3. Monthly Tuition
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#333333]">
                    The monthly tuition fee remains the same throughout the year, including the summer months, regardless of personal vacations or travel plans.
                  </p>
                </li>
                <li className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                  <span className="font-semibold text-[#6D0863] block mb-1.5">
                    4. Extended Vacations
                  </span>
                  <p className="text-[15px] leading-relaxed text-[#333333]">
                    Parents planning extended vacations of two to three months or longer are requested to discuss their plans with the teacher in advance. Students will be required to attend additional sessions upon their return to cover the missed syllabus and maintain their learning progress.
                  </p>
                </li>
              </ol>

              <p className="pt-5 border-t border-[#E8E2D8] text-[15px] leading-relaxed font-medium text-[#00597A]">
                Consistency is essential in learning Carnatic music. Regular attendance and continuous practice help students maintain their musical progress, build confidence, and stay on track with their respective groups. We sincerely appreciate parents&apos; cooperation and commitment to their children&apos;s musical journey.
              </p>
            </div>
          </div>
        </article>

        {/* Policies C, D */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
          {/* C. Monthly Class Policy */}
          <article className="rounded-2xl bg-white border border-[#E8E2D8] p-6 sm:p-8 shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-2 text-[#00597A]">
              <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.12em]">Section C</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#00597A] mb-5">
              Monthly Class Policy
            </h3>
            <ul className="space-y-3 text-[15px] leading-relaxed text-[#333333] list-disc pl-5 marker:text-[#6D0863]">
              <li>
                Students will generally receive 8 to 10 classes per month, depending on the calendar.
              </li>
              <li>
                Monthly tuition is calculated based on 8 classes per month only.
              </li>
              <li>
                Additional regular classes beyond eight classes in a month will not be charged separately.
              </li>
              <li>
                These extra classes compensate for scheduled Thanksgiving and Christmas holidays.
              </li>
              <li>
                Monthly tuition remains the same, including months with scheduled holiday breaks.
              </li>
              <li>
                Concert practice sessions are complimentary and included at no additional cost.
              </li>
            </ul>
          </article>

          {/* D. Make-Up Class Policy */}
          <article className="rounded-2xl bg-white border border-[#E8E2D8] p-6 sm:p-8 shadow-sm flex flex-col">
            <div className="flex items-center gap-2.5 mb-2 text-[#00597A]">
              <RefreshCw className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.12em]">Section D</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#00597A] mb-3">
              Make-Up Class Policy
            </h3>
            <p className="text-sm text-[#333333]/85 mb-4 leading-relaxed">
              We understand that sometimes students may be unable to attend a scheduled class.
            </p>
            <ul className="space-y-3 text-[15px] leading-relaxed text-[#333333] list-disc pl-5 marker:text-[#6D0863]">
              <li>
                Make-up classes are provided only when a class is canceled by the teacher.
              </li>
              <li>
                If a student is unable to attend for any reason, regular tuition still applies.
              </li>
              <li>
                The missed class will not be eligible for a make-up.
              </li>
              <li>
                As a courtesy, the school may offer make-up opportunities on other days when available.
              </li>
              <li>
                The teacher will recommend an appropriate make-up class based on the student&apos;s level and class schedule.
              </li>
            </ul>
          </article>
        </div>

        {/* E. Annual Concert Policy */}
        <article className="rounded-2xl bg-white border border-[#E8E2D8] overflow-hidden shadow-sm">
          <div className="h-1.5 w-full bg-[#6D0863]" aria-hidden="true" />
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2 text-[#00597A] mb-1.5">
                  <Music2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.12em]">Section E</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#00597A]">
                  Annual Concert Policy
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setConcertDetailsExpanded((prev) => !prev)}
                aria-expanded={concertDetailsExpanded}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E8E2D8] bg-[#FFFBE8] text-xs sm:text-sm font-semibold text-[#6D0863] hover:bg-[#FDD71A]/25 transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863]"
              >
                <span>{concertDetailsExpanded ? 'Show Summary' : 'Read More'}</span>
                {concertDetailsExpanded ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <p className="text-[15.5px] leading-[1.7] text-[#333333] max-w-4xl">
              Swaranjali Music School conducts an annual concert to provide students with an opportunity to showcase their musical progress, skills, and accomplishments throughout the year.
            </p>

            {concertDetailsExpanded && (
              <div className="mt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                    <h4 className="font-serif text-xl font-bold text-[#6D0863] mb-2">
                      Mandatory Participation
                    </h4>
                    <p className="text-sm leading-relaxed text-[#333333]">
                      All students are expected to participate in the annual concert unless there is an unavoidable emergency or exceptional circumstance.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                    <h4 className="font-serif text-xl font-bold text-[#6D0863] mb-2">
                      Annual Concert Fee
                    </h4>
                    <p className="text-sm leading-relaxed text-[#333333]">
                      The concert fee is mandatory because organizing a large-scale event involves several expenses, including venue rental, audio and visual arrangements, stage setup, accompanists, and other necessary arrangements.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5">
                    <h4 className="font-serif text-xl font-bold text-[#6D0863] mb-2">
                      Parental Support
                    </h4>
                    <p className="text-sm leading-relaxed text-[#333333]">
                      Organizing such a significant event would not be possible without the cooperation, encouragement, and financial support of our parents. Swaranjali Music School will also contribute toward a portion of the event expenses.
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E8E2D8] space-y-2 text-[15px] leading-relaxed text-[#333333]">
                  <p className="font-medium text-[#00597A]">
                    Our primary goal is to provide every student with a memorable and enriching performance experience while celebrating their dedication and musical growth.
                  </p>
                  <p>
                    We sincerely appreciate the continued support and understanding of all our parents in making this annual event a grand success.
                  </p>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
};
