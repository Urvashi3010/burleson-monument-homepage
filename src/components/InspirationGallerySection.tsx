import { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/monumentsData';
import { SafeImage } from './SafeImage';
import { MonumentSilhouette } from './MonumentSilhouette';

interface InspirationGallerySectionProps {
  onReferenceDesign: (designLabel: string) => void;
}

export function InspirationGallerySection({ onReferenceDesign }: InspirationGallerySectionProps) {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  return (
    <section
      id="gallery"
      className="bg-[#EFE9EC] py-20 sm:py-24 lg:py-28 border-b border-[#665159]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#665159]/20">
          <div className="max-w-xl">
            <p className="text-xs tracking-wide text-[#665159] font-medium mb-3">
              Design Inspiration Gallery
            </p>
            <h2
              className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.65rem] text-[#242423] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Quiet details drawn from gardens, archives, and Johnson County grounds.
            </h2>
          </div>
          <p className="text-sm text-[#4A4A47] max-w-sm leading-relaxed">
            Select any plate to study its proportions, botanical carving, and stone finish—or carry
            its figure number directly into your studio consultation.
          </p>
        </div>

        {/* Staggered editorial gallery layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass =
              idx === 0 || idx === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-5';

            return (
              <figure
                key={item.id}
                className={`${spanClass} group flex flex-col justify-between bg-[#F9F6F2] p-3.5 sm:p-4 border border-[#665159]/15 rounded-md`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="relative block w-full text-left overflow-hidden rounded-sm bg-[#E5DFD7] aspect-[4/3] max-h-[340px] cursor-pointer focus-visible:outline-2"
                    aria-label={`Inspect ${item.figNumber}: ${item.title}`}
                  >
                    {item.image ? (
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        fallbackTitle={item.title}
                        fallbackSubtitle={item.stoneAndCraft}
                      />
                    ) : (
                      <MonumentSilhouette
                        variant={item.plateVariant || 'botanical-arch'}
                        className="w-full h-full"
                      />
                    )}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#242423]/80 text-[#F9F6F2] rounded-sm opacity-95 group-hover:bg-[#3D4E46] transition-colors">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Inspect Plate</span>
                    </span>
                  </button>

                  <figcaption className="mt-4">
                    <div className="flex items-center justify-between gap-3 text-xs text-[#665159]">
                      <span>
                        {item.figNumber} · {item.category}
                      </span>
                      <span className="text-[#706D68]">{item.year}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl text-[#242423] font-normal">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4A4A47] leading-relaxed">
                      {item.description}
                    </p>
                  </figcaption>
                </div>

                <div className="mt-4 pt-3 border-t border-[#242423]/10 flex items-center justify-between gap-3 text-xs">
                  <span className="text-[#706D68]">{item.stoneAndCraft}</span>
                  <button
                    type="button"
                    onClick={() => onReferenceDesign(`${item.figNumber} — ${item.title}`)}
                    className="font-medium text-[#3D4E46] hover:text-[#242423] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reference Design
                  </button>
                </div>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Gallery Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#242423]/65 backdrop-blur-[2px]"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#F9F6F2] border border-[#242423]/15 rounded-md max-w-3xl w-full p-6 sm:p-8 max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#242423]/10">
              <div>
                <p className="text-xs text-[#665159]">
                  {lightboxItem.figNumber} · {lightboxItem.category}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-serif text-2xl sm:text-3xl text-[#242423] mt-1"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery plate"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#242423]/15 text-[#242423] hover:bg-[#EFE9EC] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 aspect-[4/3] max-h-[400px] w-full overflow-hidden rounded-sm bg-[#E5DFD7] border border-[#242423]/10">
              {lightboxItem.image ? (
                <SafeImage
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt || lightboxItem.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <MonumentSilhouette
                  variant={lightboxItem.plateVariant || 'botanical-arch'}
                  className="w-full h-full"
                />
              )}
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[#4A4A47] leading-relaxed max-w-xl">
                  {lightboxItem.description}
                </p>
                <p className="mt-2 text-xs text-[#706D68]">
                  {lightboxItem.stoneAndCraft} · {lightboxItem.year}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const refLabel = `${lightboxItem.figNumber} — ${lightboxItem.title}`;
                  setLightboxItem(null);
                  onReferenceDesign(refLabel);
                }}
                className="px-5 py-2.5 text-sm font-medium text-[#F9F6F2] bg-[#3D4E46] hover:bg-[#2F3E37] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Use in Enquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
