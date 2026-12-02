import React from 'react';
import { CategoryKey } from '../types';

interface CategoryArtProps {
  category: Exclude<CategoryKey, 'all'>;
}

export const CategoryArt: React.FC<CategoryArtProps> = ({ category }) => {
  switch (category) {
    case 'men':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M22 14l10 6 10-6 10 8-5 12-5-2v20H22V32l-5 2-5-12 10-8Z" strokeLinejoin="round" />
          <path d="M32 20v32" strokeLinecap="round" />
          <path d="M26 14l6 6 6-6" strokeLinejoin="round" />
        </svg>
      );
    case 'women':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M24 14c3 3 13 3 16 0l5 12-6 4 7 22H18l7-22-6-4 5-12Z" strokeLinejoin="round" />
          <path d="M23 30h18" strokeLinecap="round" />
          <circle cx="32" cy="11" r="2" fill="#E4472B" stroke="none" />
        </svg>
      );
    case 'abayas':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M25 12h14l11 16-6 24H20L14 28l11-16Z" strokeLinejoin="round" />
          <path d="M32 12v40" strokeLinecap="round" />
          <path d="M26 24c4 2 8 2 12 0" strokeLinecap="round" />
        </svg>
      );
    case 'kids':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M23 18h18l6 9-4 7-3-2v18H24V32l-3 2-4-7 6-9Z" strokeLinejoin="round" />
          <circle cx="32" cy="28" r="4" stroke="#E4472B" />
        </svg>
      );
    case 'shoes':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 40c0-4 4-8 8-12l6-8 6 5c4 3 10 4 16 5 4 1 6 4 6 8v4H12v-2Z" strokeLinejoin="round" />
          <path d="M12 42h42" strokeLinecap="round" stroke="#E4472B" strokeWidth="2" />
        </svg>
      );
    case 'accessories':
      return (
        <svg viewBox="0 0 64 64" className="h-9 w-9 text-[#111111]" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="16" y="24" width="32" height="24" rx="5" strokeLinejoin="round" />
          <path d="M23 24v-4a9 9 0 0 1 18 0v4" strokeLinecap="round" />
          <circle cx="32" cy="34" r="2.5" fill="#E4472B" stroke="none" />
        </svg>
      );
  }
};
