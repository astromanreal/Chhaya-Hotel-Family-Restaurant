import { ExternalLink, Star, Phone } from 'lucide-react';
import {
  BUSINESS,
  IMAGES,
  PageRoute,
  SAMPLE_REVIEWS,
  VALUES,
} from '../data/restaurantData';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const RATING_BREAKDOWN = [
  { stars: 5, percent: 70 },
  { stars: 4, percent: 20 },
  { stars: 3, percent: 10 },
  { stars: 2, percent: 0 },
  { stars: 1, percent: 0 },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="bg-[#F2EEE4] dark:bg-[#151F19] border-b border-[#E3DDD0] dark:border-[#26362C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-2">
            Our Story &amp; Guest Voices
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6] text-balance">
            About {BUSINESS.name}
          </h1>
          <p className="text-base text-[#4B544D] dark:text-[#B4BEB6] mt-3 max-w-2xl leading-relaxed">
            Rooted in the welcoming spirit of {BUSINESS.locality}, {BUSINESS.region}, we bring together honest homestyle flavors, restful family seating, and dependable roadside hospitality.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6]">
              A Dependable Family Stop in Chirki
            </h2>
            <p className="text-base text-[#454E47] dark:text-[#BAC4BC] leading-relaxed">
              Situated in {BUSINESS.locality} ({BUSINESS.region}), {BUSINESS.name} serves both our local neighborhood and families passing along the route. We designed our dining space to feel calm, bright, and unhurried — a place where elders, children, and busy travelers alike can pause for a satisfying meal.
            </p>
            <p className="text-base text-[#454E47] dark:text-[#BAC4BC] leading-relaxed">
              Our kitchen blends familiar North Indian vegetarian favorites, homestyle chicken and mutton curries, freshly slapped tandoori breads, steaming biryani, and quick Indo-Chinese snacks.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/menu')}
                className="h-11 px-5 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Explore Our Menu
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] text-[#1F2421] dark:text-[#F3EFE6] hover:border-[#B88A3B] dark:hover:border-[#D4AF5A] text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#8F6822] dark:text-[#D4AF5A]" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ResilientImage
              src={IMAGES.interiorHall}
              alt="Clean family dining room with teak tables and forest green chairs"
              className="rounded-xl border border-[#E3DDD0] dark:border-[#26362C] aspect-[4/3] sm:aspect-auto sm:h-full"
            />
            <ResilientImage
              src={IMAGES.exteriorGolden}
              alt="Evening exterior view and parking area in Pirtand block, Chirki"
              className="rounded-xl border border-[#E3DDD0] dark:border-[#26362C] aspect-[4/3] sm:aspect-auto sm:h-full"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F2EEE4] dark:bg-[#151F19] border-y border-[#E3DDD0] dark:border-[#26362C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6] mb-10">
            What Guides Our Hospitality
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((val) => (
              <div
                key={val.index}
                className="pt-5 border-t border-[#CFC6B4] dark:border-[#2E4236] space-y-2.5"
              >
                <span className="font-display text-sm font-semibold text-[#8F6822] dark:text-[#D4AF5A] tabular-nums">
                  {val.index}.
                </span>
                <h3 className="font-display text-xl font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#4C554E] dark:text-[#B4BEB6] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Customer Reviews Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Rating Summary Card */}
          <div className="lg:col-span-4 rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A]">
                Google Reviews Summary
              </p>
              <div className="flex items-baseline gap-3 mt-2">
                <span className="font-display text-5xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6] tabular-nums">
                  {BUSINESS.rating}
                </span>
                <span className="text-sm text-[#525B54] dark:text-[#A6B0A8]">out of 5</span>
              </div>
              <div className="flex items-center gap-1 mt-2" aria-label="4.5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < 4
                        ? 'fill-[#B88A3B] dark:fill-[#D4AF5A] text-[#B88A3B] dark:text-[#D4AF5A]'
                        : 'fill-[#B88A3B]/50 dark:fill-[#D4AF5A]/50 text-[#B88A3B] dark:text-[#D4AF5A]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-2 tabular-nums">
                Based on {BUSINESS.reviewCount} Google reviews
              </p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[#EFEADF] dark:border-[#223128]">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-10 text-[#4F5851] dark:text-[#B5BFB7] tabular-nums">
                    {row.stars} star
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-[#EFEADF] dark:bg-[#223128] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#B88A3B] dark:bg-[#D4AF5A]"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="w-9 text-right text-[#525B54] dark:text-[#A6B0A8] tabular-nums">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-3">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full h-11 px-4 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Write a Review on Google Maps</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="text-xs text-[#6B746D] dark:text-[#98A49B] text-center">
                Visited us recently? Your feedback helps fellow travelers in Jharkhand.
              </p>
            </div>
          </div>

          {/* Review Cards */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
                Featured Guest Reviews
              </h2>
              <span className="text-xs text-[#525B54] dark:text-[#A6B0A8]">
                Illustrative editable placeholders
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SAMPLE_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="p-6 rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] flex flex-col justify-between gap-5"
                >
                  <div>
                    <div
                      className="flex items-center justify-between gap-2 mb-3"
                    >
                      <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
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
                      <span className="text-xs text-[#6B746D] dark:text-[#98A49B]">
                        {review.visitType}
                      </span>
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
                      {review.origin} · {review.date}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
