import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  MONUMENT_COLLECTIONS,
  type CollectionCategory,
  type MonumentCollectionItem,
} from '../data/monumentsData';
import { SafeImage } from './SafeImage';
import { MonumentSilhouette } from './MonumentSilhouette';

interface CollectionsSectionProps {
  onSelectCollectionForInquiry: (title: string) => void;
}

const CATEGORIES: CollectionCategory[] = [
  'All Works',
  'Upright Monuments',
  'Slant & Companion',
  'Benches & Estate',
  'Bronze & Markers',
];

export function CollectionsSection({ onSelectCollectionForInquiry }: CollectionsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('All Works');
  const [selectedItem, setSelectedItem] = useState<MonumentCollectionItem | null>(null);

  const filteredItems =
    activeCategory === 'All Works'
      ? MONUMENT_COLLECTIONS
      : MONUMENT_COLLECTIONS.filter((item) => item.category === activeCategory);

  const leadItem = filteredItems[0];
  const secondaryItems = filteredItems.slice(1);

  return (
    <section
      id="collections"
      className="bg-[#F9F6F2] py-20 sm:py-24 lg:py-28 border-b border-[#242423]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section header & interactive filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#242423]/12">
          <div className="max-w-xl">
            <p className="text-xs tracking-wide text-[#665159] font-medium mb-3">
              Memorial Collections
            </p>
            <h2
              className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.65rem] text-[#242423] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Forms shaped to honor a single life or an entire family story.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter memorial collections"
            className="flex flex-wrap items-center gap-1.5 bg-[#F1ECE6] p-1.5 rounded-md border border-[#242423]/10"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#3D4E46] text-[#F9F6F2]'
                      : 'text-[#4A4A47] hover:text-[#242423] hover:bg-[#F9F6F2]/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Artistic non-repetitive editorial layout */}
        {leadItem && (
          <div className="mt-12 space-y-14">
            {/* Lead horizontal feature spread */}
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 border-b border-[#242423]/10">
              <div className="lg:col-span-6">
                <div className="max-w-[520px] bg-[#EFE9EC] p-3 border border-[#242423]/10 rounded-md">
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#E5DFD7]">
                    {leadItem.image ? (
                      <SafeImage
                        src={leadItem.image}
                        alt={leadItem.imageAlt || leadItem.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        fallbackTitle={leadItem.title}
                        fallbackSubtitle={leadItem.recommendedStone}
                      />
                    ) : (
                      <MonumentSilhouette variant={leadItem.silhouetteType} className="w-full h-full" />
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#665159]">
                  <span>{leadItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadItem.recommendedStone}</span>
                </div>
                <h3 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-4xl text-[#242423] font-normal">
                  {leadItem.title}
                </h3>
                <p className="mt-2 font-serif italic text-lg text-[#5E7369]">
                  {leadItem.subtitle}
                </p>
                <p className="mt-4 text-[15px] text-[#4A4A47] leading-relaxed max-w-xl">
                  {leadItem.description}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#242423]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#706D68]">Standard Proportions</dt>
                    <dd className="text-[#242423] mt-0.5 tabular-nums">{leadItem.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#706D68]">Surface Finish</dt>
                    <dd className="text-[#242423] mt-0.5">{leadItem.finish}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(leadItem)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#242423] border border-[#242423]/25 hover:border-[#3D4E46] hover:bg-[#E9EFEA] rounded-md transition-colors cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCollectionForInquiry(leadItem.title)}
                    className="text-sm font-medium text-[#3D4E46] border-b border-[#3D4E46]/40 hover:border-[#3D4E46] py-1 transition-colors cursor-pointer"
                  >
                    Inquire About This Form
                  </button>
                </div>
              </div>
            </article>

            {/* Secondary asymmetric collection grid */}
            {secondaryItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
                {secondaryItems.map((item, idx) => {
                  const isWide = idx < 2;
                  const colSpanClass = isWide ? 'lg:col-span-6' : 'lg:col-span-4';

                  return (
                    <article
                      key={item.id}
                      className={`${colSpanClass} flex flex-col justify-between pb-6 border-b border-[#242423]/10`}
                    >
                      <div>
                        <div className="bg-[#F1ECE6] p-2.5 border border-[#242423]/10 rounded-md">
                          <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#E5DFD7]">
                            {item.image ? (
                              <SafeImage
                                src={item.image}
                                alt={item.imageAlt || item.title}
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                                fallbackTitle={item.title}
                                fallbackSubtitle={item.recommendedStone}
                              />
                            ) : (
                              <MonumentSilhouette
                                variant={item.silhouetteType}
                                className="w-full h-full"
                              />
                            )}
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#665159]">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.recommendedStone}</span>
                        </div>

                        <h3 className="mt-2 font-serif text-2xl text-[#242423] font-normal">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#4A4A47] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 flex items-center justify-between gap-4">
                        <span className="text-xs text-[#706D68] tabular-nums">{item.dimensions}</span>
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3D4E46] hover:text-[#242423] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Inspect Form</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Serene Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="collection-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#242423]/55 backdrop-blur-[2px]"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#F9F6F2] border border-[#242423]/15 rounded-md max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#242423]/10">
              <div>
                <p className="text-xs text-[#665159]">{selectedItem.category}</p>
                <h3
                  id="collection-modal-title"
                  className="font-serif text-2xl sm:text-3xl text-[#242423] mt-1"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close specifications"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#242423]/15 text-[#242423] hover:bg-[#EFE9EC] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 aspect-[4/3] max-h-[300px] w-full overflow-hidden rounded-sm bg-[#EFE9EC] border border-[#242423]/10">
              {selectedItem.image ? (
                <SafeImage
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt || selectedItem.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <MonumentSilhouette variant={selectedItem.silhouetteType} className="w-full h-full" />
              )}
            </div>

            <p className="mt-5 text-[15px] text-[#4A4A47] leading-relaxed">
              {selectedItem.description}
            </p>

            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#242423]/10 text-sm">
              <div>
                <dt className="text-xs text-[#706D68]">Proportions</dt>
                <dd className="text-[#242423] mt-0.5 tabular-nums">{selectedItem.dimensions}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#706D68]">Recommended Stone</dt>
                <dd className="text-[#242423] mt-0.5">{selectedItem.recommendedStone}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#706D68]">Finish</dt>
                <dd className="text-[#242423] mt-0.5">{selectedItem.finish}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#706D68]">Carving Craft</dt>
                <dd className="text-[#242423] mt-0.5">{selectedItem.craftDetail}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2.5 text-sm text-[#4A4A47] hover:text-[#242423] transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedItem.title;
                  setSelectedItem(null);
                  onSelectCollectionForInquiry(title);
                }}
                className="px-5 py-2.5 text-sm font-medium text-[#F9F6F2] bg-[#3D4E46] hover:bg-[#2F3E37] rounded-md transition-colors cursor-pointer"
              >
                Discuss This Style in Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
