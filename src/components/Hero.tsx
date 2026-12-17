import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Flower2 } from 'lucide-react';
import { HERO_METRICS, STUDENT_PROFILE } from '../data/ruzbaData';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <p className="text-sm font-medium text-[#6A525C]">
                {STUDENT_PROFILE.role}
              </p>

              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.75rem,5.2vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-[#1C1518] [text-wrap:balance]">
                {STUDENT_PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#57424B] sm:text-lg sm:leading-relaxed">
                {STUDENT_PROFILE.intro}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#BE185D] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9D174D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8] cursor-pointer"
              >
                <span>Say hello</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-[#3B2A32] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FAD4E4]/55 hover:text-[#1C1518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF5F8]"
              >
                <span>About me</span>
                <ArrowDownRight className="h-4 w-4 text-[#8E6F7D]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Minimal Graphic Flower Illustration */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F3C8D8] bg-[#FCE3ED] lg:aspect-auto lg:h-full lg:min-h-[380px]">
              {!imageFailed ? (
                <img
                  src={STUDENT_PROFILE.portraitSrc}
                  alt="Minimalist pastel pink graphic flower illustration"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFEBF2] to-[#FAD4E4] p-8 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F3C8D8] bg-white text-[#BE185D]">
                    <Flower2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-[#1C1518]">
                    Ruzba
                  </p>
                  <p className="mt-1 text-sm text-[#6A525C]">
                    Year 9 · Avenues College, Adelaide
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <div className="mt-12 border-t border-b border-[#F3C8D8] py-6 sm:mt-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {HERO_METRICS.map((item) => (
              <div key={item.index} className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-xs font-medium text-[#6A525C] tabular-nums">
                  <span>{item.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.label}</span>
                </div>
                <p className="text-sm font-medium text-[#1C1518] sm:text-base">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
