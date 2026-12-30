import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EFEADF] via-[#E5DEC9] to-[#D8E0D8] dark:from-[#1A261F] dark:via-[#151F19] dark:to-[#1F2D24] text-[#1B3B2B]/70 dark:text-[#D4AF5A]/80 p-6 text-center ${className}`}
      >
        <UtensilsCrossed className="w-7 h-7 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium max-w-[200px] leading-relaxed">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EFEADF] dark:bg-[#1A261F] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={objectPosition ? { objectPosition } : undefined}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
