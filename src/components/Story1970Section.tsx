import { useState } from 'react';
import { HERITAGE_MILESTONES } from '../data/monumentsData';
import { SafeImage } from './SafeImage';

export function Story1970Section() {
  const [activeYear, setActiveYear] = useState(HERITAGE_MILESTONES[0].year);
  const currentMilestone =
    HERITAGE_MILESTONES.find((m) => m.year === activeYear) || HERITAGE_MILESTONES[0];

  return (
    <section
      id="story-1970"
      className="bg-[#F9F6F2] py-20 sm:py-24 lg:py-28 border-b border-[#242423]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Vertical heritage studio portrait */}
          <div className="lg:col-span-5">
            <figure className="max-w-[430px] mx-auto lg:mx-0">
              <div className="bg-[#E9EFEA] p-3 sm:p-4 border border-[#3D4E46]/15 rounded-md">
                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-[#DED9D1]">
                  <SafeImage
                    src="/src/assets/images/heritage_workshop_1970_1796117876370.jpg"
                    alt="Drafting table in the Burleson Monuments workshop with architectural monument drawings, brass compass dividers, and natural granite sample blocks"
                    className="w-full h-full object-cover"
                    fallbackTitle="Ellison Street Drafting Table"
                    fallbackSubtitle="Established 1970"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-[#3D4E46]">
                  <span className="font-serif italic text-sm text-[#242423]">
                    Studio drafting table · Since 1970
                  </span>
                  <span className="text-[#706D68]">216 E. Ellison St.</span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Right: 1970 Story & Interactive Milestone Timeline */}
          <div className="lg:col-span-7">
            <p className="text-xs tracking-wide text-[#3D4E46] font-medium mb-3">
              Established in 1970
            </p>
            <h2
              className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.7rem] text-[#242423] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Over fifty years on East Ellison Street, standing behind every stone we set.
            </h2>

            <p className="mt-5 text-[15px] sm:text-base text-[#4A4A47] leading-relaxed max-w-2xl">
              When Burleson Monuments opened its doors in 1970, our founders believed families
              deserved a quiet local workshop—not a distant catalog or hurried showroom. Five
              decades later, our stonecutters still welcome neighbors to the same address to trace
              granite grains in natural light and shape memorials meant to last centuries.
            </p>

            {/* Interactive Milestone Tabs */}
            <div className="mt-8">
              <div
                role="tablist"
                aria-label="Burleson Monuments heritage timeline"
                className="grid grid-cols-4 border-b border-[#242423]/15"
              >
                {HERITAGE_MILESTONES.map((milestone) => {
                  const isActive = milestone.year === activeYear;
                  return (
                    <button
                      key={milestone.year}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveYear(milestone.year)}
                      className={`pb-3.5 text-left font-serif text-xl sm:text-2xl tabular-nums transition-colors border-b-2 -mb-px cursor-pointer ${
                        isActive
                          ? 'border-[#3D4E46] text-[#242423] font-medium'
                          : 'border-transparent text-[#706D68] hover:text-[#242423]'
                      }`}
                    >
                      {milestone.year}
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 min-h-[145px]">
                <h3 className="font-serif text-2xl text-[#242423] font-normal">
                  {currentMilestone.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#665159]">
                  {currentMilestone.summary}
                </p>
                <p className="mt-3 text-[15px] text-[#4A4A47] leading-relaxed max-w-2xl">
                  {currentMilestone.detail}
                </p>
              </div>
            </div>

            {/* Quiet editorial pull-quote with top/bottom hairline rules */}
            <blockquote className="mt-8 py-6 border-y border-[#242423]/12">
              <p className="font-serif italic text-xl sm:text-2xl text-[#242423] leading-snug max-w-xl">
                “A family’s memorial is not merely purchased once—it is cared for across decades of
                added dates, changing seasons, and quiet visits.”
              </p>
              <footer className="mt-2.5 text-xs text-[#706D68]">
                Burleson Monuments · Guiding Principle since 1970
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
