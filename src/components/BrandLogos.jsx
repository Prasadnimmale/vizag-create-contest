import React from 'react';

/**
 * OFFICIAL BRAND LOGO COMPONENTS
 * ---------------------------------------------------------------------------
 * Renders the exact uploaded original logo assets with object-fit: contain,
 * preserving original typography, colours, proportions, and transparency.
 * Never wrapped in unnecessary boxes or coloured backgrounds.
 */

export function MyCityCouponsLogo({ className = 'h-10 sm:h-11', eager = false }) {
  return (
    <img
      src="/images/my-city-coupouns.png"
      alt="My City Coupons"
      width={960}
      height={352}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block w-auto max-w-full shrink-0 object-contain select-none ${className}`}
    />
  );
}

export function AkuveeraLogo({ className = 'h-7 sm:h-8', eager = false }) {
  return (
    <img
      src="/images/aku-tech.png"
      alt="Akuveera Technologies Pvt Ltd"
      width={1051}
      height={210}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block w-auto max-w-full shrink-0 object-contain select-none ${className}`}
    />
  );
}

export function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
