import React from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { CURRICULUM_LEVELS, CurriculumLevel } from '../data/schoolData';
import { SectionOrnament } from './SchoolMark';

const getTierStyles = (tier: CurriculumLevel['tier'], index: number) => {
  if (tier === 'junior') {
    return {
      cardBg: 'bg-[#FFFBE8] border-[#E8E2D8]',
      topAccent: 'bg-[#FDD71A]',
      stageColor: 'text-[#00597A]',
      headingColor: 'text-[#00597A]',
      bulletColor: 'text-[#00597A]',
    };
  }
  if (tier === 'intermediate') {
    return {
      cardBg: 'bg-[#FFFBE8] border-[#00597A]/25',
      topAccent: 'bg-[#00597A]',
      stageColor: 'text-[#00597A]',
      headingColor: 'text-[#00597A]',
      bulletColor: 'text-[#00597A]',
    };
  }
  if (index === 4) {
    return {
      cardBg: 'bg-[#FFFBE8] border-[#6D0863]/30',
      topAccent: 'bg-[#6D0863]',
      stageColor: 'text-[#6D0863]',
      headingColor: 'text-[#6D0863]',
      bulletColor: 'text-[#6D0863]',
    };
  }
  return {
    cardBg: 'bg-white border-[#E8E2D8]',
    topAccent: 'bg-[#6D0863]/80',
    stageColor: 'text-[#6D0863]',
    headingColor: 'text-[#6D0863]',
    bulletColor: 'text-[#6D0863]',
  };
};

export const CurriculumSection: React.FC = () => {
  const foundationalLevels = CURRICULUM_LEVELS.slice(0, 2);
  const advancedLevels = CURRICULUM_LEVELS.slice(2);

  return (
    <section
      id="curriculum"
      aria-labelledby="curriculum-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <SectionOrnament className="mb-3" />
          <h2
            id="curriculum-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#6D0863] leading-tight mb-4"
          >
            Our Carnatic Music Curriculum
          </h2>
          <p className="text-base sm:text-[17px] leading-[1.7] text-[#333333]">
            Our curriculum is carefully structured to help students build a strong foundation in Carnatic music and gradually progress toward advanced vocal techniques, repertoire, and Manodharma Sangeetham.
          </p>
        </div>

        {/* Progressive Journey: Tier 1 - Junior & Intermediate */}
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A]">
          <span>Foundational &amp; Intermediate Stages</span>
          <span className="h-px flex-1 bg-[#E8E2D8]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-10">
          {foundationalLevels.map((level, idx) => {
            const styles = getTierStyles(level.tier, idx);
            return (
              <article
                key={level.title}
                className={`relative rounded-2xl border ${styles.cardBg} overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col`}
              >
                <div className={`h-1.5 w-full ${styles.topAccent}`} aria-hidden="true" />
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.14em] ${styles.stageColor}`}>
                      {level.stage}
                    </span>
                    <span className="text-xs font-medium text-[#333333]/65 tabular-nums">
                      {level.topics.length} core studies
                    </span>
                  </div>
                  <h3 className={`font-serif text-2xl sm:text-[1.75rem] font-bold ${styles.headingColor} mb-2`}>
                    {level.title}
                  </h3>
                  <p className="text-sm text-[#333333]/85 mb-6 leading-relaxed">
                    {level.summary}
                  </p>
                  <ul className="space-y-2.5 mt-auto">
                    {level.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5 text-[15px] text-[#333333]">
                        <CheckCircle2
                          className={`w-4 h-4 mt-1 shrink-0 ${styles.bulletColor}`}
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Progressive Journey: Tier 2 - Advanced Levels 1, 2, 3 */}
        <div className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#6D0863]">
          <span>Advanced &amp; Concert Repertoire Stages</span>
          <span className="h-px flex-1 bg-[#E8E2D8]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {advancedLevels.map((level, idx) => {
            const styles = getTierStyles(level.tier, idx + 2);
            return (
              <article
                key={level.title}
                className={`relative rounded-2xl border ${styles.cardBg} overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col`}
              >
                <div className={`h-1.5 w-full ${styles.topAccent}`} aria-hidden="true" />
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <span className={`text-xs font-semibold uppercase tracking-[0.14em] ${styles.stageColor}`}>
                      {level.stage}
                    </span>
                    <span className="text-xs font-medium text-[#333333]/65 tabular-nums">
                      {level.topics.length} core studies
                    </span>
                  </div>
                  <h3 className={`font-serif text-2xl font-bold ${styles.headingColor} mb-2`}>
                    {level.title}
                  </h3>
                  <p className="text-sm text-[#333333]/85 mb-6 leading-relaxed">
                    {level.summary}
                  </p>
                  <ul className="space-y-2.5 mt-auto">
                    {level.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5 text-[15px] text-[#333333]">
                        <CheckCircle2
                          className={`w-4 h-4 mt-1 shrink-0 ${styles.bulletColor}`}
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Highlighted Information Card: Theory Classes & Certification Exam Preparation */}
        <div className="rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] overflow-hidden shadow-sm">
          <div className="h-1.5 w-full bg-[#FDD71A]" aria-hidden="true" />
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 mb-2 text-[#00597A]">
                <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className="font-serif text-2xl sm:text-[1.65rem] font-bold text-[#00597A]">
                  Theory Classes &amp; Certification Exam Preparation
                </h3>
              </div>
              <p className="text-[15.5px] leading-[1.7] text-[#333333]">
                Music theory will be taught when students are ready to appear for certification exams. Additional classes will be conducted to cover the required theory syllabus, revise practical lessons, and help students prepare confidently for their examinations.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <div className="inline-block w-full lg:w-auto rounded-xl bg-white border border-[#E8E2D8] px-6 py-4 text-left lg:text-right">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A] mb-1">
                  Additional Exam Preparation Sessions
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#6D0863] tabular-nums">
                  $15 <span className="font-sans text-sm font-medium text-[#333333]">per one-hour session</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
