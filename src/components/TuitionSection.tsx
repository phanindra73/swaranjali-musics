import React, { useState } from 'react';
import { CalendarClock, CreditCard, LayoutGrid, Table2 } from 'lucide-react';
import { TUITION_TIERS } from '../data/schoolData';
import { SectionOrnament } from './SchoolMark';

export const TuitionSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  return (
    <section
      id="tuition"
      aria-labelledby="tuition-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionOrnament className="mb-3" />
            <h2
              id="tuition-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#6D0863] leading-tight mb-3"
            >
              Tuition Fees (2027–2029)
            </h2>
            <p className="text-base text-[#333333]/85 leading-relaxed">
              Transparent monthly tuition plans tailored to each student&apos;s curriculum stage and weekly session schedule.
            </p>
          </div>

          <div
            role="group"
            aria-label="Tuition display format"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FFFBE8] border border-[#E8E2D8] self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              aria-pressed={viewMode === 'cards'}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] ${
                viewMode === 'cards'
                  ? 'bg-[#6D0863] text-white shadow-sm'
                  : 'text-[#333333] hover:text-[#6D0863]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>Pricing Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] ${
                viewMode === 'table'
                  ? 'bg-[#6D0863] text-white shadow-sm'
                  : 'text-[#333333] hover:text-[#6D0863]'
              }`}
            >
              <Table2 className="w-4 h-4" aria-hidden="true" />
              <span>Comparison Table</span>
            </button>
          </div>
        </div>

        {viewMode === 'cards' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {TUITION_TIERS.map((tier, idx) => {
              const isAdvanced = idx === 2;
              return (
                <article
                  key={tier.level}
                  className={`rounded-2xl border overflow-hidden shadow-sm flex flex-col ${
                    isAdvanced
                      ? 'bg-[#FFFBE8] border-[#6D0863]/30'
                      : 'bg-[#FFFBE8] border-[#E8E2D8]'
                  }`}
                >
                  <div
                    className={`h-1.5 w-full ${isAdvanced ? 'bg-[#6D0863]' : 'bg-[#00597A]'}`}
                    aria-hidden="true"
                  />
                  <div className="p-6 sm:p-8 flex-1 flex flex-col">
                    <div className="mb-6 pb-4 border-b border-[#E8E2D8]">
                      <h3
                        className={`font-serif text-2xl sm:text-[1.75rem] font-bold ${
                          isAdvanced ? 'text-[#6D0863]' : 'text-[#00597A]'
                        }`}
                      >
                        {tier.level}
                      </h3>
                      <p className="text-sm text-[#333333]/80 mt-1">{tier.subtitle}</p>
                    </div>

                    <div className="space-y-4 flex-1">
                      {tier.options.map((option) => (
                        <div
                          key={option.optionName}
                          className="rounded-xl bg-white border border-[#E8E2D8] p-4 flex items-center justify-between gap-4"
                        >
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00597A] mb-1">
                              {option.optionName}
                            </p>
                            <p className="text-sm font-medium text-[#333333]">
                              {option.frequency} · {option.sessionLength}
                            </p>
                            {option.classCount && (
                              <p className="text-xs text-[#333333]/75 mt-0.5 tabular-nums">
                                {option.classCount}
                              </p>
                            )}
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-serif text-3xl font-bold text-[#6D0863] tabular-nums">
                              {option.price}
                            </span>
                            <span className="block text-[11px] text-[#333333]/70 font-medium">
                              per month
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mb-12 rounded-2xl border border-[#E8E2D8] overflow-hidden shadow-sm bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FFFBE8] border-b border-[#E8E2D8]">
                    <th className="py-4 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#6D0863]">
                      Level
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#00597A]">
                      Plan Option
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#00597A]">
                      Weekly Frequency
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#00597A]">
                      Session Duration
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#00597A]">
                      Monthly Classes
                    </th>
                    <th className="py-4 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#6D0863] text-right">
                      Monthly Tuition
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E2D8] text-sm">
                  {TUITION_TIERS.flatMap((tier) =>
                    tier.options.map((opt, optIdx) => (
                      <tr
                        key={`${tier.level}-${opt.optionName}`}
                        className="hover:bg-[#FFFBE8]/60 transition-colors"
                      >
                        <td className="py-4 px-5 font-serif text-base font-bold text-[#6D0863]">
                          {optIdx === 0 ? tier.level : <span className="text-[#333333]/45 font-sans text-xs font-medium">{tier.level}</span>}
                        </td>
                        <td className="py-4 px-5 font-semibold text-[#00597A]">
                          {opt.optionName}
                        </td>
                        <td className="py-4 px-5 text-[#333333]">{opt.frequency}</td>
                        <td className="py-4 px-5 text-[#333333] tabular-nums">{opt.sessionLength}</td>
                        <td className="py-4 px-5 text-[#333333] tabular-nums">
                          {opt.classCount ?? '4 classes'}
                        </td>
                        <td className="py-4 px-5 text-right font-serif text-2xl font-bold text-[#6D0863] tabular-nums">
                          {opt.price}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tuition Payment Policy Information Box */}
        <div className="rounded-2xl bg-[#FFFBE8] border border-[#E8E2D8] overflow-hidden shadow-sm">
          <div className="h-1.5 w-full bg-[#FDD71A]" aria-hidden="true" />
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2.5 mb-5">
              <CreditCard className="w-5 h-5 text-[#00597A] shrink-0" aria-hidden="true" />
              <h3 className="font-serif text-2xl sm:text-[1.7rem] font-bold text-[#00597A]">
                Tuition Payment Policy
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div className="rounded-xl bg-white border border-[#E8E2D8] p-4 flex items-start gap-3">
                <CalendarClock className="w-5 h-5 text-[#6D0863] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-[15px] text-[#333333] leading-relaxed">
                  Monthly tuition is due at the beginning of each month, on or before the 7th.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#E8E2D8] p-4 flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-[#00597A] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-[15px] text-[#333333] leading-relaxed">
                  Payments can be made by cash or Zelle.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#E8E2D8] p-4 flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#FDD71A]/45 text-[#6D0863] font-bold text-xs flex items-center justify-center mt-0.5 shrink-0 tabular-nums">
                  7
                </span>
                <p className="text-[15px] text-[#333333] leading-relaxed">
                  Payments received after the 7th will be considered late.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#E8E2D8] p-4 flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#6D0863]/10 text-[#6D0863] font-bold text-xs flex items-center justify-center mt-0.5 shrink-0 tabular-nums">
                  $5
                </span>
                <p className="text-[15px] text-[#333333] leading-relaxed">
                  A $5 late fee will be added for each additional week that the payment remains outstanding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
