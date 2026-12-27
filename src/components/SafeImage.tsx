import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container via-surface-warm to-champagne-beige text-espresso-subtle p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-7 h-7 text-accent-deep opacity-70" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-headline text-title-md text-on-surface/80">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
