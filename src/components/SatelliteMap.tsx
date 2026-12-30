import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/restaurantData';

interface SatelliteMapProps {
  heightClass?: string;
  showHeader?: boolean;
}

export function SatelliteMap({ heightClass = 'h-[360px] sm:h-[420px]', showHeader = true }: SatelliteMapProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19]">
      {showHeader && (
        <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E3DDD0] dark:border-[#26362C]">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#8F6822] dark:text-[#D4AF5A] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1F2421] dark:text-[#F3EFE6]">
                {BUSINESS.address}
              </p>
              <p className="text-xs text-[#525B54] dark:text-[#A6B0A8] tabular-nums">
                Satellite View · Zoom Level 18 · {BUSINESS.coordinates.label}
              </p>
            </div>
          </div>
          <a
            href={BUSINESS.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}

      <div className={`relative w-full ${heightClass} bg-[#E8E2D5] dark:bg-[#1A261F]`}>
        <iframe
          title="Chhaya Hotel & Family Restaurant Satellite Location Map"
          src={BUSINESS.satelliteMapEmbedUrl}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
