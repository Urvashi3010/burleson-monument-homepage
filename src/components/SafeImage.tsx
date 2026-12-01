import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Burleson Monuments',
  fallbackSubtitle = 'Custom Granite Craftsmanship',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EBE6E0] text-[#4A4A47] p-8 text-center border border-[#D8D1C8] ${className}`}
      >
        <svg
          className="w-10 h-10 mb-3 text-[#5E7369]"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 33V14C11 9.5 15 6 20 6C25 6 29 9.5 29 14V33"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path d="M7 33H33" stroke="currentColor" strokeWidth="1.25" />
          <path d="M16 17H24" stroke="currentColor" strokeWidth="1.1" />
          <path d="M17.5 21H22.5" stroke="currentColor" strokeWidth="1.1" />
        </svg>
        <p className="font-serif text-lg text-[#242423]">{fallbackTitle}</p>
        <p className="text-xs text-[#706D68] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
