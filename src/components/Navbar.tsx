import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Focus', href: '#focus' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavAction = (href: string) => {
    setMobileOpen(false);
    if (href === '#contact') {
      onContactClick();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-950/15 bg-pink-polka">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 sm:gap-8 sm:px-8">
        {/* Zone 1: Single text element wordmark with matching pastel pink clearing for legibility */}
        <a
          href="#home"
          className="rounded-md bg-[#FBCFE8]/95 px-2.5 py-1 font-display text-xl font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 transition-colors hover:text-[#9D174D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBCFE8]"
        >
          Ruzba
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-5 md:gap-8 rounded-lg bg-[#FBCFE8]/95 px-4 py-1.5 text-sm font-semibold text-[#18181B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-0.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#9D174D] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#9D174D] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBCFE8] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#18181B] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#9D174D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBCFE8] cursor-pointer"
          >
            Get in touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#18181B]/25 bg-[#FFF5F8] text-[#18181B] transition-colors hover:bg-white sm:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="border-t border-zinc-950/15 bg-[#FFF5F8] px-6 py-4 sm:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavAction(link.href)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#18181B] transition-colors hover:bg-[#FBCFE8]/60 hover:text-[#9D174D]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContactClick();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#18181B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9D174D]"
            >
              Get in touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
