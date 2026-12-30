import { MapPin, Phone, Star, ArrowUpRight } from 'lucide-react';
import { BUSINESS, NAV_LINKS, PageRoute } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#15291E] dark:bg-[#090E0B] text-[#EDE7D9] border-t border-[#233E2F] dark:border-[#1E2C23]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-2xl font-semibold text-[#FAF8F3] tracking-tight inline-block"
            >
              {BUSINESS.name}
            </a>
            <p className="text-sm text-[#C4CECA] max-w-sm leading-relaxed">
              {BUSINESS.tagline}. A welcoming hotel and family dining stop in {BUSINESS.locality}, serving freshly prepared homestyle meals to local families and highway travelers.
            </p>
            <div className="flex items-center gap-2 text-sm text-[#E2C67F] pt-1 tabular-nums">
              <Star className="w-4 h-4 fill-[#D4AF5A] text-[#D4AF5A]" aria-hidden="true" />
              <span className="font-semibold">{BUSINESS.rating}/5</span>
              <span className="text-[#9AA8A1]">·</span>
              <span className="text-[#C4CECA]">Based on {BUSINESS.reviewCount} Google reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-[#FAF8F3] tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => handleLink(e, link.route)}
                    className="text-[#C4CECA] hover:text-[#E2C67F] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-sans text-sm font-semibold text-[#FAF8F3] tracking-wide">
              Visit &amp; Contact
            </h3>
            <div className="space-y-3 text-sm text-[#C4CECA]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF5A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF5A] shrink-0" aria-hidden="true" />
                <a
                  href={BUSINESS.phoneHref}
                  className="text-[#FAF8F3] hover:text-[#E2C67F] transition-colors font-medium tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <p className="text-xs text-[#9AA8A1] pt-1">
                {BUSINESS.hoursPlaceholder}
              </p>
              <div className="pt-2">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E2C67F] hover:text-[#F3DFAA] transition-colors"
                >
                  <span>Get Directions on Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#264132] dark:border-[#1E2C23] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#9AA8A1]">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p className="tabular-nums">
            {BUSINESS.category} · Coordinates {BUSINESS.coordinates.label}
          </p>
        </div>
      </div>
    </footer>
  );
}
