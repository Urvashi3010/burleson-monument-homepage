import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Collections', href: '#collections' },
  { label: 'Granite & Carving', href: '#granite-showcase' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Our Story', href: '#story-1970' },
];

export function Navbar({ onNavigateConsultation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F6F2]/95 backdrop-blur-sm border-b border-[#242423]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#242423] whitespace-nowrap shrink-0 hover:text-[#3D4E46] transition-colors"
        >
          Burleson Monuments
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-normal text-[#4A4A47]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#242423] hover:border-[#5E7369] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateConsultation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#F9F6F2] bg-[#3D4E46] hover:bg-[#2F3E37] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#242423] border border-[#242423]/15 rounded-md hover:bg-[#EFE9EC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F9F6F2] border-b border-[#242423]/10 px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2 text-base text-[#242423] border-b border-[#242423]/8 hover:text-[#3D4E46] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateConsultation();
              }}
              className="mt-2 w-full py-3 px-5 text-sm font-medium text-[#F9F6F2] bg-[#3D4E46] hover:bg-[#2F3E37] rounded-md transition-colors cursor-pointer"
            >
              Request Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
