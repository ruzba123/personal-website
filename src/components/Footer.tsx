import { ArrowUp } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/ruzbaData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#3B2A32] bg-[#1C1518] py-12 text-[#FFF5F8]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8">
        <div>
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight text-[#FFF5F8] transition-colors hover:text-[#FBCFE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBCFE8] rounded-sm"
          >
            {STUDENT_PROFILE.name}
          </a>
          <p className="mt-1 text-xs text-[#E5B8CA]">
            © 2026 {STUDENT_PROFILE.name} · {STUDENT_PROFILE.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#F5D5E1]">
          <a
            href="#home"
            className="whitespace-nowrap transition-colors hover:text-[#FBCFE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBCFE8] rounded-sm"
          >
            Home
          </a>
          <a
            href="#about"
            className="whitespace-nowrap transition-colors hover:text-[#FBCFE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBCFE8] rounded-sm"
          >
            About
          </a>
          <a
            href="#focus"
            className="whitespace-nowrap transition-colors hover:text-[#FBCFE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBCFE8] rounded-sm"
          >
            Focus
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap transition-colors hover:text-[#FBCFE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBCFE8] rounded-sm"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#4D3741] bg-[#2A1F24] px-3 py-1.5 text-xs font-medium text-[#FFF5F8] whitespace-nowrap shrink-0 transition-colors hover:border-[#FBCFE8] hover:bg-[#FBCFE8] hover:text-[#1C1518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBCFE8] cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
