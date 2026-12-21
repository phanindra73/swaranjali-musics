import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { SectionOrnament } from './SchoolMark';

const TOPIC_INDEX = [
  { id: 'topic-1', num: '01', title: 'Do I Have to Practice Every Day?' },
  { id: 'topic-2', num: '02', title: 'How Long Should I Practice?' },
  { id: 'topic-3', num: '03', title: 'When Is the Best Time to Practice?' },
  { id: 'topic-4', num: '04', title: 'How Should I Practice?' },
  { id: 'topic-5', num: '05', title: 'What Should I Practice?' },
  { id: 'topic-6', num: '06', title: 'Importance of Participating in Musical Events' },
];

export const BlogSection: React.FC = () => {
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({
    'topic-1': true,
    'topic-2': true,
    'topic-3': true,
    'topic-4': true,
    'topic-5': true,
    'topic-6': true,
  });

  const allExpanded = Object.values(expandedTopics).every(Boolean);

  const toggleTopic = (id: string) => {
    setExpandedTopics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const nextState = !allExpanded;
    setExpandedTopics({
      'topic-1': nextState,
      'topic-2': nextState,
      'topic-3': nextState,
      'topic-4': nextState,
      'topic-5': nextState,
      'topic-6': nextState,
    });
  };

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="bg-[#FFFBE8] py-16 sm:py-20 lg:py-24 border-b border-[#E8E2D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <SectionOrnament className="mb-3" />
          <h2
            id="blog-heading"
            className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#6D0863] leading-tight mb-3"
          >
            Music Learning &amp; Practice Insights
          </h2>
          <p className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#00597A]">
            Practice Tips for Carnatic Music Students
          </p>
        </div>

        {/* Editorial Layout: Sticky Reading Index + Main Article */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Margin Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <figure className="rounded-2xl bg-white border border-[#E8E2D8] overflow-hidden shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#2D1727]">
                <img
                  src="/src/assets/images/blog_morning_sadhana_1796821930588.jpg"
                  alt="Wooden Tanpura beside handwritten swara notation book and lit brass diya in morning sunlight"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-4 text-xs font-serif italic text-[#333333]/85 border-t border-[#E8E2D8]">
                Daily Shruthi alignment and focused sadhana form the heart of Carnatic vocal mastery.
              </figcaption>
            </figure>

            <div className="rounded-2xl bg-white border border-[#E8E2D8] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#E8E2D8]">
                <div className="flex items-center gap-2 text-[#00597A]">
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.12em]">
                    Article Topics
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="text-xs font-semibold text-[#6D0863] hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D0863] rounded"
                >
                  {allExpanded ? 'Collapse All' : 'Expand All'}
                </button>
              </div>
              <ol className="space-y-2.5 text-sm">
                {TOPIC_INDEX.map((topic) => (
                  <li key={topic.id}>
                    <a
                      href={`#${topic.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setExpandedTopics((prev) => ({ ...prev, [topic.id]: true }));
                        requestAnimationFrame(() => {
                          document.getElementById(topic.id)?.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start',
                          });
                        });
                      }}
                      className="flex items-start gap-2.5 text-[#333333] hover:text-[#6D0863] transition-colors leading-snug"
                    >
                      <span className="font-mono text-xs font-semibold text-[#00597A] mt-0.5 tabular-nums">
                        {topic.num}.
                      </span>
                      <span>{topic.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Right Editorial Article Column */}
          <article className="lg:col-span-8 rounded-2xl bg-white border border-[#E8E2D8] p-6 sm:p-10 shadow-sm">
            {/* Editorial Introduction */}
            <div className="pb-8 mb-8 border-b border-[#E8E2D8]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#00597A] mb-3">
                Swaranjali Editorial Guide
              </p>
              <p className="text-base sm:text-lg leading-[1.8] text-[#333333] first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[#6D0863] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9]">
                Regular practice is an important part of learning Carnatic music. It helps students develop their voice, improve concentration, build confidence, and enjoy steady progress.
              </p>
            </div>

            <div className="space-y-10">
              {/* TOPIC 1 */}
              <section id="topic-1" className="pb-8 border-b border-[#E8E2D8]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A]">
                      01. Consistency
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#00597A] mt-1">
                      Do I Have to Practice Every Day?
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTopic('topic-1')}
                    aria-expanded={expandedTopics['topic-1']}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E8E2D8] text-xs font-semibold text-[#6D0863] hover:bg-[#FFFBE8] transition-colors shrink-0"
                  >
                    <span>{expandedTopics['topic-1'] ? 'Read Less' : 'Read More'}</span>
                    {expandedTopics['topic-1'] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <p className="text-lg font-semibold text-[#6D0863] mb-4">
                  Yes—every day!
                </p>

                {expandedTopics['topic-1'] && (
                  <div className="space-y-5 text-[15.5px] leading-[1.75] text-[#333333]">
                    <blockquote className="py-5 px-6 rounded-xl bg-[#FFFBE8] border-y border-[#E8E2D8] text-center">
                      <p className="font-serif italic text-2xl text-[#6D0863] mb-1">
                        &ldquo;Practice only on the days you eat.&rdquo;
                      </p>
                      <footer className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00597A]">
                        — Dr. Shinichi Suzuki
                      </footer>
                    </blockquote>

                    <p>
                      Daily practice should become a natural part of everyday life, woven gently into a student&apos;s daily rhythm rather than treated as an occasional chore.
                    </p>

                    <blockquote className="py-5 px-6 rounded-xl bg-[#FFFBE8] border-y border-[#E8E2D8] text-center">
                      <p className="font-serif italic text-xl sm:text-2xl text-[#6D0863] mb-1">
                        &ldquo;Teaching music is not the main purpose. I want to make good citizens.&rdquo;
                      </p>
                      <footer className="text-xs font-semibold uppercase tracking-[0.1em] text-[#00597A]">
                        — Dr. Shinichi Suzuki
                      </footer>
                    </blockquote>

                    <p>
                      Music education reaches far beyond notes and melodies: regular music learning helps children develop discipline, patience, focus, confidence, sensitivity, and perseverance that carry into every area of life.
                    </p>
                    <p>
                      Remember also that the voice is a muscle—just like any physical skill, regular daily practice strengthens vocal endurance, steadies pitch control, and improves overall vocal quality.
                    </p>
                  </div>
                )}
              </section>

              {/* TOPIC 2 */}
              <section id="topic-2" className="pb-8 border-b border-[#E8E2D8]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A]">
                      02. Duration
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#00597A] mt-1">
                      How Long Should I Practice?
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTopic('topic-2')}
                    aria-expanded={expandedTopics['topic-2']}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E8E2D8] text-xs font-semibold text-[#6D0863] hover:bg-[#FFFBE8] transition-colors shrink-0"
                  >
                    <span>{expandedTopics['topic-2'] ? 'Read Less' : 'Read More'}</span>
                    {expandedTopics['topic-2'] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {expandedTopics['topic-2'] && (
                  <ul className="space-y-3 text-[15.5px] leading-[1.7] text-[#333333] list-disc pl-5 marker:text-[#6D0863]">
                    <li>
                      <strong className="font-semibold text-[#6D0863]">Beginners and intermediate students:</strong> At least 30 minutes a day.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#6D0863]">Advanced students:</strong> Gradually increase to an hour or more depending on goals, repertoire, performances, and examinations.
                    </li>
                    <li>
                      Always prioritize <strong className="font-semibold text-[#00597A]">quality and focused practice over quantity</strong>—attentive singing for 30 minutes yields far greater progress than distracted repetition.
                    </li>
                  </ul>
                )}
              </section>

              {/* TOPIC 3 */}
              <section id="topic-3" className="pb-8 border-b border-[#E8E2D8]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A]">
                      03. Timing
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#00597A] mt-1">
                      When Is the Best Time to Practice?
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTopic('topic-3')}
                    aria-expanded={expandedTopics['topic-3']}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E8E2D8] text-xs font-semibold text-[#6D0863] hover:bg-[#FFFBE8] transition-colors shrink-0"
                  >
                    <span>{expandedTopics['topic-3'] ? 'Read Less' : 'Read More'}</span>
                    {expandedTopics['topic-3'] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {expandedTopics['topic-3'] && (
                  <div className="space-y-3 text-[15.5px] leading-[1.7] text-[#333333]">
                    <p>
                      The best time to practice is whenever students can consistently find dedicated time in their daily routine. Helpful windows and settings include:
                    </p>
                    <ul className="space-y-2 list-disc pl-5 marker:text-[#6D0863]">
                      <li>Early morning, when the mind is calm and the voice is rested.</li>
                      <li>Soon after coming home from school, before evening fatigue sets in.</li>
                      <li>A quiet environment free from background distractions.</li>
                      <li>A time with sufficient energy and concentration.</li>
                      <li>A regular practice schedule kept consistently from day to day.</li>
                    </ul>
                  </div>
                )}
              </section>

              {/* TOPIC 4 */}
              <section id="topic-4" className="pb-8 border-b border-[#E8E2D8]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A]">
                      04. Practice Habits
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#00597A] mt-1">
                      How Should I Practice?
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTopic('topic-4')}
                    aria-expanded={expandedTopics['topic-4']}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E8E2D8] text-xs font-semibold text-[#6D0863] hover:bg-[#FFFBE8] transition-colors shrink-0"
                  >
                    <span>{expandedTopics['topic-4'] ? 'Read Less' : 'Read More'}</span>
                    {expandedTopics['topic-4'] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {expandedTopics['topic-4'] && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[15px] text-[#333333]">
                    {[
                      'Always practice with Shruthi.',
                      'Practice at the same time every day.',
                      'Maintain comfortable, upright posture.',
                      'Keep a practice log.',
                      'Set a small goal for each session.',
                      'Practice with purpose.',
                    ].map((habit) => (
                      <div
                        key={habit}
                        className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] px-4 py-3 font-medium"
                      >
                        {habit}
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* TOPIC 5 */}
              <section id="topic-5" className="pb-8 border-b border-[#E8E2D8]">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A]">
                      05. Session Structure
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#00597A] mt-1">
                      What Should I Practice?
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTopic('topic-5')}
                    aria-expanded={expandedTopics['topic-5']}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E8E2D8] text-xs font-semibold text-[#6D0863] hover:bg-[#FFFBE8] transition-colors shrink-0"
                  >
                    <span>{expandedTopics['topic-5'] ? 'Read Less' : 'Read More'}</span>
                    {expandedTopics['topic-5'] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {expandedTopics['topic-5'] && (
                  <div className="space-y-3 text-[15.5px] leading-[1.7] text-[#333333]">
                    <p>
                      A good practice session should balance thoughtful review with newly introduced material:
                    </p>
                    <ul className="space-y-2 list-disc pl-5 marker:text-[#6D0863]">
                      <li>Review previously learned lessons.</li>
                      <li>Practice the new lesson taught in class.</li>
                      <li>Spend time on Akara Sadhana, especially basic lessons and Varnams.</li>
                      <li>Identify areas that need improvement and work through challenging phrases patiently.</li>
                      <li>Regularly revise older lessons so your repertoire stays performance-ready.</li>
                    </ul>
                  </div>
                )}
              </section>

              {/* TOPIC 6 */}
              <section id="topic-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00597A]">
                      06. Stage &amp; Community
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#00597A] mt-1">
                      Importance of Participating in Musical Events
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTopic('topic-6')}
                    aria-expanded={expandedTopics['topic-6']}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E8E2D8] text-xs font-semibold text-[#6D0863] hover:bg-[#FFFBE8] transition-colors shrink-0"
                  >
                    <span>{expandedTopics['topic-6'] ? 'Read Less' : 'Read More'}</span>
                    {expandedTopics['topic-6'] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {expandedTopics['topic-6'] && (
                  <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#333333]">
                    <p>
                      Participating in musical events and school concerts plays a vital role in shaping well-rounded Carnatic vocalists. Performing before an audience nurtures:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {[
                        'Improved Musical Skills',
                        'Stage Confidence',
                        'Experience with Accompanists',
                        'Group Coordination',
                        'Performance Management',
                        'Discipline and Commitment',
                        'Cultural and Spiritual Growth',
                      ].map((benefit) => (
                        <div
                          key={benefit}
                          className="rounded-lg bg-[#FFFBE8] border border-[#E8E2D8] px-4 py-2.5 text-sm font-semibold text-[#6D0863]"
                        >
                          {benefit}
                        </div>
                      ))}
                    </div>

                    <p>
                      During live concerts, students learn to perform alongside classical instruments such as violin and mridangam, maintain close synchronization with fellow singers, stay anchored to Shruthi and Talam under stage conditions, and develop genuine musical teamwork.
                    </p>

                    <div className="rounded-xl bg-[#FFFBE8] border border-[#E8E2D8] p-5 space-y-2">
                      <p className="font-serif text-xl font-semibold text-[#6D0863]">
                        Every performance is a valuable learning experience. The more students participate, the more they grow, both musically and personally.
                      </p>
                      <p className="text-sm text-[#00597A] font-medium">
                        We warmly encourage parents to support and inspire their children&apos;s active participation in musical events throughout the year.
                      </p>
                    </div>
                  </div>
                )}
              </section>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
