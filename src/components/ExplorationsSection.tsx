import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { EXPLORATIONS, ExplorationItem } from '../data/ruzbaData';

export function ExplorationsSection() {
  const [selected, setSelected] = useState<ExplorationItem | null>(null);

  useEffect(() => {
    if (!selected) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected]);

  return (
    <section id="focus" className="border-t border-[#F3C8D8] bg-[#FFEBF2]/65 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#6A525C]">02. Current Focus</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight tracking-tight text-[#1C1518] [text-wrap:balance]">
              Selected student explorations.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57424B]">
            Small, self-directed studies built between coursework to test ideas in
            layout, legibility, and calm everyday software.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXPLORATIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group flex flex-col justify-between rounded-2xl border border-[#F3C8D8] bg-white p-6 text-left transition-colors duration-150 hover:border-[#E5A7BF] hover:bg-[#FFF9FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6A525C] tabular-nums">
                    <span>{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.term}</span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#8E6F7D] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#BE185D]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#1C1518]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#57424B]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#F5D9E4] pt-4 text-xs font-medium text-[#6A525C]">
                {item.stack}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Minimal Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exploration-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1518]/40 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#F3C8D8] bg-white p-6 sm:p-8 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#6A525C] tabular-nums">
                  <span>{selected.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selected.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selected.term}</span>
                </div>
                <h3
                  id="exploration-modal-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1C1518]"
                >
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project notes"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F3C8D8] text-[#57424B] transition-colors hover:bg-[#FFEBF2] hover:text-[#1C1518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#57424B]">
              {selected.summary}
            </p>

            <div className="mt-6 border-t border-[#F3C8D8] pt-5">
              <p className="text-xs font-medium text-[#6A525C]">Study Notes</p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3B2A32]">
                {selected.details.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-xs font-medium text-[#8E6F7D] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F3C8D8] pt-5">
              <span className="text-xs font-medium text-[#6A525C]">
                {selected.stack}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[40px] rounded-lg bg-[#BE185D] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#9D174D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE185D] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
