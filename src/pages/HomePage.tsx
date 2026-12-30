import { ArrowRight, Phone, Star } from 'lucide-react';
import {
  BUSINESS,
  HIGHLIGHTS,
  IMAGES,
  MENU_ITEMS,
  PageRoute,
  SAMPLE_REVIEWS,
} from '../data/restaurantData';
import { ResilientImage } from '../components/ResilientImage';
import { VegIndicator } from '../components/VegIndicator';
import { SatelliteMap } from '../components/SatelliteMap';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 6);

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-end overflow-hidden bg-[#112018]">
        <img
          src={IMAGES.heroSpread}
          alt="Warm Indian family dining table spread at Chhaya Hotel & Family Restaurant"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1A13]/92 via-[#0D1A13]/58 to-[#0D1A13]/25"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-sm text-[#E2C67F] font-medium mb-3">
              {BUSINESS.locality}, {BUSINESS.region} · {BUSINESS.category}
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.8vw,3.9rem)] font-semibold leading-[1.08] tracking-tight text-[#FAF8F3] text-balance">
              {BUSINESS.name}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-[#EAE3D2] font-normal max-w-xl leading-relaxed">
              {BUSINESS.tagline}. Freshly prepared North Indian curries, tandoori breads, biryani, and everyday comforts for families and travelers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/menu')}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg bg-[#D4AF5A] hover:bg-[#E2C67F] text-[#0E1511] text-sm sm:text-base font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-lg border border-[#FAF8F3]/45 bg-[#0E1511]/45 hover:bg-[#FAF8F3]/15 text-[#FAF8F3] text-sm sm:text-base font-medium backdrop-blur-xs transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#E2C67F]" aria-hidden="true" />
                <span>Call Now · {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="border-b border-[#E3DDD0] dark:border-[#26362C] bg-[#F2EEE4] dark:bg-[#151F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-6 lg:gap-x-10">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 lg:border-r lg:last:border-r-0 border-[#D8D0C0] dark:border-[#26362C] lg:pr-6"
              >
                <span className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3B2B] dark:text-[#E2C67F] tabular-nums">
                  {item.value}
                </span>
                <span className="text-sm font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                  {item.label}
                </span>
                <span className="text-xs sm:text-sm text-[#525B54] dark:text-[#A6B0A8]">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-2">
              Signature Kitchen Favorites
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6] text-balance">
              From Our Family Kitchen
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/menu')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] dark:text-[#E2C67F] hover:text-[#8F6822] dark:hover:text-[#F3DFAA] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Highlight Photo Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-xl overflow-hidden border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19]">
            <ResilientImage
              src={IMAGES.paneerHandi}
              alt="Paneer Butter Masala, Yellow Dal Tadka, and Garlic Naan"
              className="aspect-[16/10] w-full"
            />
            <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <VegIndicator diet="veg" />
                  <span className="text-xs text-[#525B54] dark:text-[#A6B0A8]">· North Indian Classic</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                  Paneer Butter Masala &amp; Dal Tadka
                </h3>
                <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1 leading-relaxed">
                  Velvety tomato-cashew paneer and ghee-tempered lentils paired with crisp garlic butter naan.
                </p>
              </div>
              <span className="font-semibold text-base text-[#1B3B2B] dark:text-[#E2C67F] tabular-nums whitespace-nowrap shrink-0">
                ₹260
              </span>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19]">
            <ResilientImage
              src={IMAGES.dumBiryani}
              alt="Chicken Dum Biryani served in a clay handi with raita"
              className="aspect-[16/10] w-full"
            />
            <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <VegIndicator diet="non-veg" />
                  <span className="text-xs text-[#525B54] dark:text-[#A6B0A8]">· Rice &amp; Biryani</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                  Chicken Dum Biryani
                </h3>
                <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1 leading-relaxed">
                  Long-grain saffron basmati steamed in a clay handi with caramelized onions, mint, and chilled raita.
                </p>
              </div>
              <span className="font-semibold text-base text-[#1B3B2B] dark:text-[#E2C67F] tabular-nums whitespace-nowrap shrink-0">
                ₹290
              </span>
            </div>
          </div>
        </div>

        {/* 6 Signature Dishes List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredDishes.map((dish) => (
            <div
              key={dish.id}
              className="p-5 rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <VegIndicator diet={dish.diet} />
                  <span className="text-xs text-[#525B54] dark:text-[#A6B0A8]">
                    {dish.category}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                  {dish.name}
                </h3>
                <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1.5 leading-relaxed">
                  {dish.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#EFEADF] dark:border-[#223128]">
                <span className="text-xs text-[#6B746D] dark:text-[#98A49B]">
                  {dish.note ?? 'Editable sample price'}
                </span>
                <span className="text-base font-semibold text-[#1B3B2B] dark:text-[#E2C67F] tabular-nums">
                  ₹{dish.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mini Owner Welcome Section */}
      <section className="bg-[#F2EEE4] dark:bg-[#151F19] border-y border-[#E3DDD0] dark:border-[#26362C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-[#DED6C5] dark:border-[#26362C] bg-[#EAE3D4] dark:bg-[#1A261F] aspect-[4/5] max-w-md mx-auto lg:mx-0">
                <ResilientImage
                  src={IMAGES.ownerPortrait}
                  alt="Owner of Chhaya Hotel & Family Restaurant welcoming guests"
                  objectPosition="32% 16%"
                  imgClassName="scale-[1.18] origin-[32%_22%]"
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A]">
                A Warm Welcome
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6] text-balance">
                “Every guest who stops in Chirki deserves a clean table and honest, comforting food.”
              </h2>
              <p className="text-base text-[#464F48] dark:text-[#B8C2BA] leading-relaxed max-w-2xl">
                At {BUSINESS.name}, we run our dining hall with the same warmth we would offer family visiting home. Whether you are traveling through Pirtand block, stopping for morning tea, or celebrating a family dinner, our kitchen prepares each meal fresh with care.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                <div>
                  <p className="text-sm font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                    Proprietor &amp; Host (Name Placeholder)
                  </p>
                  <p className="text-xs text-[#525B54] dark:text-[#A6B0A8]">
                    {BUSINESS.name} · {BUSINESS.locality}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] dark:text-[#E2C67F] hover:text-[#8F6822] dark:hover:text-[#F3DFAA] transition-colors cursor-pointer"
                >
                  <span>Meet the Owner &amp; View Gallery</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-2">
              Guest Impressions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6]">
              Rated {BUSINESS.rating}/5 by Families &amp; Travelers
            </h2>
            <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-2">
              Based on {BUSINESS.reviewCount} Google reviews · Sample review cards below are editable placeholders.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] dark:text-[#E2C67F] hover:text-[#8F6822] dark:hover:text-[#F3DFAA] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>Read More &amp; Review Us</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="p-5 sm:p-6 rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] flex flex-col justify-between gap-5"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#B88A3B] dark:text-[#D4AF5A] mb-3"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? 'fill-[#B88A3B] dark:fill-[#D4AF5A] text-[#B88A3B] dark:text-[#D4AF5A]'
                          : 'text-[#D8D0C0] dark:text-[#314438]'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm text-[#353D37] dark:text-[#D4DDD6] leading-relaxed">
                  “{review.comment}”
                </p>
              </div>
              <div className="pt-3 border-t border-[#EFEADF] dark:border-[#223128]">
                <p className="text-sm font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                  {review.author}
                </p>
                <p className="text-xs text-[#525B54] dark:text-[#A6B0A8] mt-0.5">
                  {review.visitType} · {review.origin}
                </p>
                <p className="text-xs text-[#7A827C] dark:text-[#869289] mt-0.5">
                  {review.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Satellite Map Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-2">
              Find Us Easily
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6]">
              Located in Pirtand Block, Chirki
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] dark:text-[#E2C67F] hover:text-[#8F6822] dark:hover:text-[#F3DFAA] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <span>Booking &amp; Full Contact Details</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <SatelliteMap heightClass="h-[340px] sm:h-[400px]" />
      </section>
    </div>
  );
}
