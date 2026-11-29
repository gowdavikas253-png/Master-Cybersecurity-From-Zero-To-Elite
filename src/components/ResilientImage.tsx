import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackGradient?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'security',
  fallbackGradient = 'from-primary-container/25 via-surface-container-low to-surface-container-lowest',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${fallbackGradient} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0, 243, 255, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 243, 255, 0.16) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-1.5 px-2 text-center">
          <span
            aria-hidden="true"
            className="material-symbols-outlined select-none text-primary-container"
            style={{ fontSize: '26px' }}
          >
            {fallbackIcon}
          </span>
          {fallbackLabel && (
            <span className="font-label-xs text-label-xs tracking-widest text-on-surface-variant uppercase">
              {fallbackLabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
