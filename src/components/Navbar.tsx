import { useState, useEffect } from 'react';
import { Menu, X, Phone, Sun, Moon } from 'lucide-react';
import { BUSINESS, NAV_LINKS, PageRoute } from '../data/restaurantData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({ currentRoute, onNavigate, isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F3]/95 dark:bg-[#0E1511]/95 backdrop-blur-md border-b border-[#E3DDD0] dark:border-[#26362C] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label={BUSINESS.name}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88A3B] rounded"
        >
          <span className="hidden xl:inline">{BUSINESS.name}</span>
          <span className="hidden sm:inline xl:hidden">Chhaya Hotel &amp; Restaurant</span>
          <span className="sm:hidden">Chhaya Hotel</span>
        </a>

        {/* Desktop Nav Zone */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 shrink-0"
        >
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleLinkClick(e, link.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B88A3B] rounded ${
                  active
                    ? 'text-[#1B3B2B] dark:text-[#E2C67F]'
                    : 'text-[#4F5851] dark:text-[#B5BFB7] hover:text-[#1B3B2B] dark:hover:text-[#F3EFE6]'
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#B88A3B] dark:bg-[#D4AF5A] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] bg-white/80 dark:bg-[#151F19] text-[#1F2421] dark:text-[#F3EFE6] hover:border-[#B88A3B] dark:hover:border-[#D4AF5A] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-[#D4AF5A]" aria-hidden="true" />
                <span className="hidden lg:inline text-xs font-medium">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#1B3B2B]" aria-hidden="true" />
                <span className="hidden lg:inline text-xs font-medium">Dark</span>
              </>
            )}
          </button>

          <a
            href={BUSINESS.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] bg-white/80 dark:bg-[#151F19] text-[#1F2421] dark:text-[#F3EFE6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A3B]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E3DDD0] dark:border-[#26362C] bg-[#FAF8F3] dark:bg-[#0E1511] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = currentRoute === link.route;
              return (
                <a
                  key={link.route}
                  href={link.route}
                  onClick={(e) => handleLinkClick(e, link.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium transition-colors ${
                    active
                      ? 'bg-[#EFEADF] dark:bg-[#1A261F] text-[#1B3B2B] dark:text-[#E2C67F]'
                      : 'text-[#3F4841] dark:text-[#C5CFC7] hover:bg-[#F2EEE4] dark:hover:bg-[#151F19]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E3DDD0] dark:border-[#26362C]">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center justify-center gap-2 min-h-[46px] w-full rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now · {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
