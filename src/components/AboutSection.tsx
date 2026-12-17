import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import {
  COURSEWORK,
  OUTSIDE_CLASS,
  OVERVIEW_PILLARS,
  STUDENT_PROFILE,
} from '../data/ruzbaData';

type AboutTab = 'overview' | 'coursework' | 'outside';

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>('overview');
  const [deskFailed, setDeskFailed] = useState(false);

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Section Heading & Minimal Workspace Photo */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#6A525C]">01. About Me</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight tracking-tight text-[#1C1518] [text-wrap:balance]">
              Learning through clarity, code, and careful craft.
            </h2>

            <figure className="mt-8">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F3C8D8] bg-[#FFEBF2]">
                {!deskFailed ? (
                  <img
                    src={STUDENT_PROFILE.deskSrc}
                    alt="Ruzba's minimal study desk with notebook, laptop, and morning sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setDeskFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFEBF2] to-[#FAD4E4] p-8 text-center">
                    <BookOpen className="h-7 w-7 text-[#6A525C]" aria-hidden="true" />
                    <p className="mt-3 text-sm font-medium text-[#1C1518]">
                      Study Workspace
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-3 flex items-center gap-2 text-xs text-[#6A525C]">
                <span>Daily workspace</span>
                <span aria-hidden="true">·</span>
                <span>Notes &amp; morning light</span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Bio Narrative & Interactive Tabs */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-[1.7] text-[#57424B]">
              <p>
                I&apos;m Ruzba, a Year 9 student at Avenues College in Adelaide,
                South Australia. My curiosity started with noticing how clean
                design and thoughtful digital tools make studying and creating
                feel much calmer and more enjoyable.
              </p>
              <p>
                Between school terms and art projects, I enjoy experimenting with
                HTML, CSS, and React, sketching floral illustrations, and
                learning how simple layouts can communicate ideas clearly. I&apos;m
                currently available from 12 Dec to 26 January for creative
                collaborations and summer projects.
              </p>
            </div>

            {/* Interactive Segmented Tab Control */}
            <div className="mt-10">
              <div
                role="tablist"
                aria-label="About me details"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#F3C8D8] bg-[#FFE8F1] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  onClick={() => setActiveTab('overview')}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] ${
                    activeTab === 'overview'
                      ? 'bg-white text-[#1C1518] shadow-xs'
                      : 'text-[#6A525C] hover:text-[#1C1518]'
                  }`}
                >
                  Overview
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'coursework'}
                  onClick={() => setActiveTab('coursework')}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] ${
                    activeTab === 'coursework'
                      ? 'bg-white text-[#1C1518] shadow-xs'
                      : 'text-[#6A525C] hover:text-[#1C1518]'
                  }`}
                >
                  Coursework
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'outside'}
                  onClick={() => setActiveTab('outside')}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] ${
                    activeTab === 'outside'
                      ? 'bg-white text-[#1C1518] shadow-xs'
                      : 'text-[#6A525C] hover:text-[#1C1518]'
                  }`}
                >
                  Outside Class
                </button>
              </div>

              {/* Tab Panels */}
              <div className="mt-6 border-t border-[#F3C8D8]">
                {activeTab === 'overview' && (
                  <div role="tabpanel" className="divide-y divide-[#F3C8D8]">
                    {OVERVIEW_PILLARS.map((pillar) => (
                      <div
                        key={pillar.label}
                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                      >
                        <dt className="text-sm font-medium text-[#6A525C] sm:col-span-4">
                          {pillar.label}
                        </dt>
                        <dd className="text-sm font-medium leading-relaxed text-[#1C1518] sm:col-span-8">
                          {pillar.items}
                        </dd>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'coursework' && (
                  <div role="tabpanel" className="divide-y divide-[#F3C8D8]">
                    {COURSEWORK.map((course) => (
                      <div
                        key={course.code}
                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                      >
                        <div className="sm:col-span-4">
                          <p className="text-xs font-medium text-[#6A525C] tabular-nums">
                            {course.code} · {course.term}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#1C1518]">
                            {course.title}
                          </p>
                        </div>
                        <p className="text-sm leading-relaxed text-[#57424B] sm:col-span-8 sm:self-center">
                          {course.focus}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'outside' && (
                  <div role="tabpanel" className="divide-y divide-[#F3C8D8]">
                    {OUTSIDE_CLASS.map((item) => (
                      <div
                        key={item.title}
                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                      >
                        <div className="sm:col-span-4">
                          <p className="text-xs font-medium text-[#6A525C] tabular-nums">
                            {item.period}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#1C1518]">
                            {item.title}
                          </p>
                        </div>
                        <p className="text-sm leading-relaxed text-[#57424B] sm:col-span-8 sm:self-center">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
