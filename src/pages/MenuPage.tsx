import { useMemo, useState } from 'react';
import { Phone } from 'lucide-react';
import {
  BUSINESS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
} from '../data/restaurantData';
import { VegIndicator } from '../components/VegIndicator';

type DietFilter = 'all' | 'veg' | 'non-veg';

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [dietFilter, setDietFilter] = useState<DietFilter>('all');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const dietMatch = dietFilter === 'all' || item.diet === dietFilter;
      return categoryMatch && dietMatch;
    });
  }, [selectedCategory, dietFilter]);

  const groupedCategories = useMemo(() => {
    const categoriesToShow =
      selectedCategory === 'All' ? MENU_CATEGORIES : [selectedCategory];
    return categoriesToShow
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, filteredItems]);

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="bg-[#F2EEE4] dark:bg-[#151F19] border-b border-[#E3DDD0] dark:border-[#26362C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-2">
                {BUSINESS.name} · Dining Menu
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6]">
                Homestyle Indian Menu
              </h1>
              <p className="text-base text-[#4B544D] dark:text-[#B4BEB6] mt-3 leading-relaxed">
                Freshly cooked starters, rich North Indian curries, clay-oven breads, fragrant biryani, quick Indo-Chinese favorites, and refreshing drinks. Prices shown in ₹ (INR) are editable placeholders — call ahead to check daily specials or group orders.
              </p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Order / Inquire · {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Filters Toolbar */}
      <section className="sticky top-16 sm:top-[72px] z-20 bg-[#FAF8F3]/95 dark:bg-[#0E1511]/95 backdrop-blur-md border-b border-[#E3DDD0] dark:border-[#26362C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full"
            >
              {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`h-9 px-3.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511]'
                        : 'bg-[#F2EEE4] dark:bg-[#151F19] text-[#454E47] dark:text-[#B8C2BA] hover:bg-[#E7E0D0] dark:hover:bg-[#1D2B22]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Veg / Non-Veg Segmented Control */}
            <div
              role="group"
              aria-label="Dietary preference"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2EEE4] dark:bg-[#151F19] border border-[#E3DDD0] dark:border-[#26362C] shrink-0"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'veg', label: 'Veg' },
                  { id: 'non-veg', label: 'Non-Veg' },
                ] as const
              ).map((option) => {
                const active = dietFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDietFilter(option.id)}
                    className={`h-8 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#233329] text-[#1B3B2B] dark:text-[#F3EFE6] shadow-xs'
                        : 'text-[#525B54] dark:text-[#A6B0A8] hover:text-[#1F2421] dark:hover:text-[#F3EFE6]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        <div className="flex items-center justify-between text-xs text-[#525B54] dark:text-[#A6B0A8] border-b border-[#E3DDD0] dark:border-[#26362C] pb-3 tabular-nums">
          <span>
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
          </span>
          <span>Prices in INR (₹) · Editable placeholders</span>
        </div>

        {groupedCategories.length === 0 ? (
          <div className="py-16 text-center rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19]">
            <p className="font-display text-xl text-[#1F2421] dark:text-[#F3EFE6]">
              No matching dishes in this filter
            </p>
            <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-2">
              Try switching back to All dishes to explore our full menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setDietFilter('all');
              }}
              className="mt-5 h-10 px-4 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] text-sm font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          groupedCategories.map(({ category, items }) => (
            <div key={category} className="space-y-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E3DDD0] dark:border-[#26362C] pb-3">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
                  {category}
                </h2>
                <span className="text-xs text-[#525B54] dark:text-[#A6B0A8] tabular-nums shrink-0">
                  {items.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((dish) => (
                  <article
                    key={dish.id}
                    className="p-5 rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] hover:border-[#C5B79C] dark:hover:border-[#3A5243] transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <VegIndicator diet={dish.diet} />
                        {dish.note && (
                          <span className="text-xs font-medium text-[#8F6822] dark:text-[#D4AF5A]">
                            {dish.note}
                          </span>
                        )}
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold text-[#1F2421] dark:text-[#F3EFE6] leading-snug">
                          {dish.name}
                        </h3>
                        <span className="text-base font-semibold text-[#1B3B2B] dark:text-[#E2C67F] tabular-nums whitespace-nowrap shrink-0">
                          ₹{dish.price}
                        </span>
                      </div>
                      <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-2 leading-relaxed">
                        {dish.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
