import { useMemo, useState } from 'react';
import { Phone, Expand } from 'lucide-react';
import {
  BUSINESS,
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GalleryCategory,
  IMAGES,
} from '../data/restaurantData';
import { ResilientImage } from '../components/ResilientImage';
import { Lightbox } from '../components/Lightbox';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="bg-[#F2EEE4] dark:bg-[#151F19] border-b border-[#E3DDD0] dark:border-[#26362C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-2">
            People &amp; Places
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6]">
            Meet the Owner &amp; Gallery
          </h1>
          <p className="text-base text-[#4B544D] dark:text-[#B4BEB6] mt-3 max-w-2xl leading-relaxed">
            Take a closer look at our dining hall, freshly prepared dishes, roadside exterior with guest parking, and the family behind {BUSINESS.name}.
          </p>
        </div>
      </section>

      {/* Dedicated Meet the Owner Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-[#EAE3D4] dark:bg-[#1A261F]">
              <ResilientImage
                src={IMAGES.ownerPortrait}
                alt="Portrait placeholder for the owner of Chhaya Hotel & Family Restaurant"
                objectPosition="32% 16%"
                imgClassName="scale-[1.18] origin-[32%_22%]"
                className="w-full h-[380px] sm:h-[460px] lg:h-full"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
              <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A]">
                Meet the Owner
              </p>
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
                  Owner Name Placeholder
                </h2>
                <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1">
                  Founder &amp; Proprietor · {BUSINESS.name}, {BUSINESS.locality}
                </p>
              </div>
              <div className="space-y-4 text-base text-[#444D46] dark:text-[#BCC6BE] leading-relaxed">
                <p>
                  {BUSINESS.name} was founded with a simple promise to our community in Pirtand block, Chirki: serve every traveler and neighboring family the kind of clean, wholesome meal we would gladly share at our own home table.
                </p>
                <p>
                  From early morning masala chai to late-evening family dinners, we stay personally involved in sourcing fresh ingredients, keeping our kitchen spotless, and welcoming guests with unhurried courtesy. Replace this story and portrait anytime with your own personal bio and family photograph.
                </p>
              </div>
              <div className="pt-3 flex flex-wrap items-center gap-4 border-t border-[#EFEADF] dark:border-[#223128]">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Speak With Us · {BUSINESS.phoneDisplay}</span>
                </a>
                <span className="text-xs text-[#6B746D] dark:text-[#98A49B]">
                  Direct reservations &amp; family event inquiries
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Photo Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
              Photo Gallery
            </h2>
            <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1.5">
              Select any category below or click a photograph to view full size.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`h-9 px-3.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511]'
                      : 'bg-[#F2EEE4] dark:bg-[#151F19] text-[#454E47] dark:text-[#B8C2BA] hover:bg-[#E7E0D0] dark:hover:bg-[#1D2B22]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group text-left rounded-xl overflow-hidden border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] hover:border-[#B88A3B] dark:hover:border-[#D4AF5A] transition-colors cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={photo.src}
                  alt={photo.title}
                  objectPosition={photo.objectPosition}
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  className="w-full h-full"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-black/55 text-white opacity-90 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <p className="text-xs font-medium text-[#8F6822] dark:text-[#D4AF5A]">
                  {photo.category}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#1F2421] dark:text-[#F3EFE6] mt-1">
                  {photo.title}
                </h3>
                <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1 leading-relaxed">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <Lightbox
        photos={visiblePhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
