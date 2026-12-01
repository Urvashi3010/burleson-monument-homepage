import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FAMILY_TESTIMONIALS } from '../data/monumentsData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FAMILY_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? FAMILY_TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === FAMILY_TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      aria-label="Words from North Texas families"
      className="bg-[#3D4E46] text-[#F9F6F2] py-20 sm:py-24 lg:py-28 border-b border-[#F9F6F2]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Section title & calm navigation */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-wide text-[#D4E0D9] font-medium mb-3">
                Words from Families
              </p>
              <h2
                className="font-serif font-normal text-3xl sm:text-4xl text-[#F9F6F2] leading-[1.14]"
                style={{ textWrap: 'balance' }}
              >
                Trusted in quiet moments across Johnson County.
              </h2>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous family reflection"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-[#F9F6F2]/25 text-[#F9F6F2] hover:bg-[#F9F6F2]/10 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next family reflection"
                className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-[#F9F6F2]/25 text-[#F9F6F2] hover:bg-[#F9F6F2]/10 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="ml-2 text-xs text-[#D4E0D9] tabular-nums">
                0{activeIndex + 1} / 0{FAMILY_TESTIMONIALS.length}
              </span>
            </div>
          </div>

          {/* Right column: Featured editorial quote + 3-family index */}
          <div className="lg:col-span-8">
            <blockquote className="pb-10 border-b border-[#F9F6F2]/20">
              <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2rem] text-[#F9F6F2] leading-[1.35]">
                “{current.quote}”
              </p>
              <footer className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#E4ECE7]">
                <span className="font-medium text-[#F9F6F2]">{current.familyName}</span>
                <span aria-hidden="true">·</span>
                <span>{current.location}</span>
                <span aria-hidden="true">·</span>
                <span>{current.memorialType}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{current.year}</span>
              </footer>
            </blockquote>

            {/* Uncluttered family switcher list */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {FAMILY_TESTIMONIALS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`text-left pt-3 border-t transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#F9F6F2] text-[#F9F6F2]'
                        : 'border-[#F9F6F2]/20 text-[#C8D5CD] hover:border-[#F9F6F2]/50 hover:text-[#F9F6F2]'
                    }`}
                  >
                    <p className="font-serif text-lg">{item.familyName}</p>
                    <p className="text-xs opacity-85 mt-0.5">{item.location}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
