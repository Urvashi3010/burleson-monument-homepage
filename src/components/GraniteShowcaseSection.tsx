import { useState } from 'react';
import { ENGRAVING_TECHNIQUES, GRANITE_SWATCHES } from '../data/monumentsData';
import { SafeImage } from './SafeImage';

export function GraniteShowcaseSection() {
  const [selectedSwatchId, setSelectedSwatchId] = useState(GRANITE_SWATCHES[0].id);
  const [selectedTechniqueId, setSelectedTechniqueId] = useState(ENGRAVING_TECHNIQUES[0].id);

  const activeSwatch =
    GRANITE_SWATCHES.find((s) => s.id === selectedSwatchId) || GRANITE_SWATCHES[0];
  const activeTechnique =
    ENGRAVING_TECHNIQUES.find((t) => t.id === selectedTechniqueId) || ENGRAVING_TECHNIQUES[0];

  const isLightStone = activeSwatch.id === 'sierra-white';

  return (
    <section
      id="granite-showcase"
      className="bg-[#242423] text-[#F9F6F2] py-20 sm:py-24 lg:py-28 border-b border-[#F9F6F2]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Header & Stone Selection */}
          <div className="lg:col-span-7">
            <p className="text-xs tracking-wide text-[#B7C7BE] font-medium mb-3">
              Granite & Engraving
            </p>
            <h2
              className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.65rem] text-[#F9F6F2] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Domestic quarries chosen for density, natural tone, and crisp lettering contrast.
            </h2>
            <p className="mt-4 text-[15px] text-[#D2CEC8] leading-relaxed max-w-xl">
              Every granite carries its own mineral grain and quiet light reflectance. Select a
              stone below to preview its quarry origin, crystal texture, and recommended carving
              technique.
            </p>

            {/* Interactive Swatch Selector */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
              {GRANITE_SWATCHES.map((swatch) => {
                const isSelected = swatch.id === activeSwatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => setSelectedSwatchId(swatch.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-2.5 rounded-md border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#31312F] border-[#B7C7BE]'
                        : 'bg-[#2B2B29] border-[#F9F6F2]/12 hover:border-[#F9F6F2]/30'
                    }`}
                  >
                    <div
                      className="w-full h-12 rounded-sm border border-black/25 mb-2.5"
                      style={{
                        backgroundColor: swatch.baseColor,
                        backgroundImage: `radial-gradient(${swatch.specklePrimary} 1px, transparent 1px), radial-gradient(${swatch.speckleSecondary} 1px, transparent 1px)`,
                        backgroundSize: '7px 7px, 11px 11px',
                        backgroundPosition: '0 0, 3px 4px',
                      }}
                    />
                    <p className="text-xs font-medium text-[#F9F6F2] leading-snug">
                      {swatch.name}
                    </p>
                    <p className="text-[11px] text-[#ABA69E] mt-0.5 truncate">{swatch.origin}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Granite Live Specimen Plate */}
            <div className="mt-6 bg-[#1C1C1B] border border-[#F9F6F2]/12 rounded-md p-6 sm:p-7">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Tactile mineral texture preview with simulated engraved inscription */}
                <div className="sm:col-span-5">
                  <div
                    className="aspect-square rounded-sm border border-[#F9F6F2]/15 flex flex-col items-center justify-center p-5 text-center shadow-inner"
                    style={{
                      backgroundColor: activeSwatch.baseColor,
                      backgroundImage: `radial-gradient(${activeSwatch.specklePrimary} 1.15px, transparent 1.15px), radial-gradient(${activeSwatch.speckleSecondary} 1px, transparent 1px)`,
                      backgroundSize: '8px 8px, 13px 13px',
                      backgroundPosition: '0 0, 4px 5px',
                    }}
                  >
                    <div
                      className={`border px-4 py-5 w-full ${
                        isLightStone
                          ? 'border-[#242423]/25 bg-[#F9F6F2]/15'
                          : 'border-[#F9F6F2]/25 bg-black/10'
                      }`}
                    >
                      <p
                        className={`font-serif text-xl sm:text-2xl tracking-[0.08em] ${
                          isLightStone ? 'text-[#242423]' : 'text-[#F5F2ED]'
                        }`}
                      >
                        HARPER
                      </p>
                      <p
                        className={`mt-1.5 text-[11px] tracking-[0.14em] tabular-nums ${
                          isLightStone ? 'text-[#4A4A47]' : 'text-[#E3DFD8]'
                        }`}
                      >
                        1934 · 2024
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quarry & Contrast Specifications */}
                <div className="sm:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C7B3BA]">
                    <span>{activeSwatch.origin}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSwatch.toneLabel}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#F9F6F2]">
                    {activeSwatch.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#D2CEC8] leading-relaxed">
                    {activeSwatch.description}
                  </p>

                  <dl className="mt-5 pt-4 border-t border-[#F9F6F2]/10 space-y-2.5 text-xs">
                    <div>
                      <dt className="text-[#ABA69E]">Lettering Contrast</dt>
                      <dd className="text-[#F9F6F2] mt-0.5">{activeSwatch.letteringContrast}</dd>
                    </div>
                    <div>
                      <dt className="text-[#ABA69E]">Best Suited For</dt>
                      <dd className="text-[#F9F6F2] mt-0.5">{activeSwatch.recommendedFor}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Engraving Techniques & Macro Craft Photo */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <figure className="bg-[#1C1C1B] p-3 border border-[#F9F6F2]/12 rounded-md">
              <div className="aspect-square max-h-[340px] w-full overflow-hidden rounded-sm bg-[#2D2D2B]">
                <SafeImage
                  src="/src/assets/images/granite_engraving_detail_1796117874999.jpg"
                  alt="Macro studio view of deep V-cut serif lettering and carved olive branch relief on dark charcoal granite"
                  className="w-full h-full object-cover"
                  fallbackTitle="Deep V-Cut Lettering"
                  fallbackSubtitle="Macro engraving study"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-3 text-xs text-[#ABA69E]">
                <span className="font-serif italic text-sm text-[#F9F6F2]">
                  Raking light on hand-cut V-serif letters
                </span>
                <span>1:1 Macro</span>
              </figcaption>
            </figure>

            {/* Interactive Engraving Method Selector */}
            <div className="bg-[#2B2B29] border border-[#F9F6F2]/12 rounded-md p-5 sm:p-6">
              <p className="text-xs text-[#B7C7BE] font-medium mb-3">
                Carving & Etching Techniques
              </p>

              <div className="flex flex-col gap-2">
                {ENGRAVING_TECHNIQUES.map((tech) => {
                  const isActive = tech.id === activeTechnique.id;
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => setSelectedTechniqueId(tech.id)}
                      aria-pressed={isActive}
                      className={`text-left px-4 py-3 rounded-sm border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#3D4E46] border-[#B7C7BE]/50 text-[#F9F6F2]'
                          : 'bg-transparent border-[#F9F6F2]/10 text-[#D2CEC8] hover:border-[#F9F6F2]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-serif text-lg">{tech.title}</span>
                        <span className="text-[11px] opacity-80 whitespace-nowrap">
                          {tech.depthProfile}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-[#F9F6F2]/10">
                <p className="text-sm text-[#D2CEC8] leading-relaxed">{activeTechnique.summary}</p>
                <p className="mt-2 text-xs text-[#B7C7BE]">{activeTechnique.detailNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
