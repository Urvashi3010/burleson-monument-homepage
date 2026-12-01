import { SafeImage } from './SafeImage';

const CRAFT_STAGES = [
  {
    number: '01',
    title: 'Listening & Quiet Design',
    body: 'Every memorial begins around our drafting table on East Ellison Street. We review cemetery guidelines, discuss beloved symbols or handwriting, and sketch gentle proportions without sales pressure.',
  },
  {
    number: '02',
    title: 'Quarry Block Selection',
    body: 'We source dense, enduring domestic granites—from Marble Falls Texas Pink to Elberton Blue-Gray—inspecting mineral grain consistency so lettering stays crisp across generations.',
  },
  {
    number: '03',
    title: 'Hand-Guided Carving & Lettering',
    body: 'Full-scale stencils are laid directly onto the stone. Letters are sandblasted into deep V-cut channels and botanical reliefs are refined by chisel to catch natural daylight.',
  },
  {
    number: '04',
    title: 'Permanent Foundation & Setting',
    body: 'Our own crew pours reinforced foundations and sets each monument level across Burleson, Cleburne, Joshua, Alvarado, and surrounding North Texas cemeteries.',
  },
];

export function HeritageCraftSection() {
  return (
    <section
      id="craftsmanship"
      className="bg-[#E9EFEA] py-20 sm:py-24 lg:py-28 border-b border-[#3D4E46]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Storytelling & workshop photography */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-wide text-[#3D4E46] font-medium mb-3">
              Heritage & Craftsmanship
            </p>
            <h2
              className="font-serif font-normal text-3xl sm:text-4xl text-[#242423] leading-[1.14]"
              style={{ textWrap: 'balance' }}
            >
              Patience is the first tool in any stone workshop.
            </h2>

            <p className="mt-5 text-[15px] sm:text-base text-[#4A4A47] leading-relaxed">
              A meaningful monument does not announce itself with noise. It speaks through balanced
              stone thickness, thoughtful margins around a family name, and relief work deep enough
              for morning sun to trace quietly across the face.
            </p>

            <figure className="mt-8 max-w-[460px]">
              <div className="p-3 bg-[#F9F6F2] border border-[#3D4E46]/15 rounded-md">
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#DDD9D2]">
                  <SafeImage
                    src="/src/assets/images/craftsmanship_stone_carving_1796117873614.jpg"
                    alt="Master stonecutter inspecting hand-carved botanical relief and lettering on natural granite in the workshop"
                    className="w-full h-full object-cover"
                    fallbackTitle="Ellison Street Workshop"
                    fallbackSubtitle="Hand-guided stone carving"
                  />
                </div>
                <figcaption className="mt-3 text-xs text-[#4A4A47] flex items-center justify-between gap-3">
                  <span className="font-serif italic text-sm text-[#242423]">
                    Hand-finishing botanical relief under north studio light
                  </span>
                  <span className="text-[#706D68] shrink-0">Burleson, TX</span>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Right column: Numbered craft discipline with hairline dividers */}
          <div className="lg:col-span-7 lg:pt-4">
            <div className="border-t border-[#3D4E46]/20">
              {CRAFT_STAGES.map((stage) => (
                <article
                  key={stage.number}
                  className="py-7 border-b border-[#3D4E46]/20 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-2">
                    <span className="font-serif text-2xl sm:text-3xl text-[#3D4E46] tabular-nums">
                      {stage.number}.
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#242423] font-medium">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-[15px] text-[#4A4A47] leading-relaxed max-w-xl">
                      {stage.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
