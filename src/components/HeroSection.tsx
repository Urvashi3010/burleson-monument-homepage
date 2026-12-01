import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export function HeroSection({ onScheduleClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="bg-[#F9F6F2] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-[#242423]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial typography column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#665159] mb-5">
              <span>Established 1970</span>
              <span aria-hidden="true" className="text-[#8D757E]">
                ·
              </span>
              <span>216 East Ellison St., Burleson, Texas</span>
            </div>

            <h1
              className="font-serif font-normal text-[#242423] leading-[1.08] tracking-[-0.015em] max-w-2xl"
              style={{
                fontSize: 'clamp(2.4rem, 4.3vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Stone shaped with quiet reverence, crafted to endure for generations.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#4A4A47] leading-relaxed max-w-xl">
              For over five decades on East Ellison Street, we have helped Johnson County
              families design personal granite memorials through calm conversation, thoughtful
              proportion, and unhurried hand-guided carving.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#F9F6F2] bg-[#3D4E46] hover:bg-[#2F3E37] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#collections"
                className="inline-flex items-center gap-2 py-2.5 text-sm font-medium text-[#242423] border-b border-[#8D757E] hover:text-[#665159] hover:border-[#665159] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Memorial Collections
              </a>
            </div>

            {/* Quiet unboxed studio facts */}
            <div className="mt-12 pt-6 border-t border-[#242423]/10 w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="font-serif text-2xl text-[#242423] tabular-nums">55+ Years</p>
                <p className="text-xs text-[#706D68] mt-0.5">Burleson family craft since 1970</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#242423]">Domestic Quarries</p>
                <p className="text-xs text-[#706D68] mt-0.5">Texas, Georgia & Dakota granite</p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#242423]">Full-Scale Proofing</p>
                <p className="text-xs text-[#706D68] mt-0.5">Drawn quietly before carving</p>
              </div>
            </div>
          </motion.div>

          {/* Moderate-sized architectural monument photograph */}
          <motion.figure
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:justify-self-end w-full max-w-[500px] mx-auto"
          >
            <div className="bg-[#EFE9EC] p-3 sm:p-4 border border-[#242423]/10 rounded-md">
              <div className="overflow-hidden rounded-sm aspect-[4/3] bg-[#E2DDD6]">
                <SafeImage
                  src="/src/assets/images/hero_upright_monument_1796117873819.jpg"
                  alt="Upright carved Georgia blue-gray granite monument standing among soft native Texas meadow grasses"
                  className="w-full h-full object-cover"
                  fallbackTitle="Ellison Serpentine Upright"
                  fallbackSubtitle="Georgia Blue-Gray Granite"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#665159]">
                <span className="italic font-serif text-sm text-[#242423]">
                  Fig. 01 · Upright Oak-Relief Stele
                </span>
                <span className="text-[#706D68] whitespace-nowrap">Georgia Blue-Gray Granite</span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
