import React, { useState } from 'react';
import { getPexelsUrl } from '../data/catalog';

interface EditorialImageProps {
  pexelsId: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
  aspectClass?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  pexelsId,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle,
  priority = false,
  aspectClass = '',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E9DFD0] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={getPexelsUrl(pexelsId)}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE6D8] via-[#E9DFD0] to-[#DFD1BC] p-4 text-center">
          <svg
            viewBox="0 0 48 48"
            className="mb-2 h-9 w-9 text-[#111111]/45"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M16 11h16l5 8-5 4v14H16V23l-5-4 5-8Z" strokeLinejoin="round" />
            <path d="M20 11a4 4 0 0 0 8 0" strokeLinecap="round" />
          </svg>
          <span className="font-display text-sm font-semibold text-[#111111]/75">
            {fallbackTitle || alt}
          </span>
        </div>
      )}

      {/* Soft sand shimmer placeholder while image loads */}
      {!loaded && !failed && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#EFE6D8] via-[#E9DFD0] to-[#E2D4C0]"
          aria-hidden="true"
        />
      )}
    </div>
  );
};
