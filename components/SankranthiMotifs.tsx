'use client';

import React from 'react';

/**
 * Traditional Sankranthi Kolam / Muggu (ముగ్గు) Vector Motif
 */
export function MugguMandala({ className = 'w-10 h-10 text-amber-300' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* 8-pointed traditional flower muggu with dots */}
      <circle cx="50" cy="50" r="6" fill="currentColor" fillOpacity="0.9" />
      <circle cx="50" cy="50" r="14" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
      
      {/* 8 Petals / Curves */}
      <path
        d="M50 36 C42 20, 58 20, 50 36 M50 64 C42 80, 58 80, 50 64 M36 50 C20 42, 20 58, 36 50 M64 50 C80 42, 80 58, 64 50"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M40 40 C28 28, 40 16, 40 40 M60 60 C72 72, 60 84, 60 60 M60 40 C72 28, 84 40, 60 40 M40 60 C28 72, 16 60, 40 60"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Dots (చుక్కలు) */}
      <circle cx="50" cy="18" r="2.5" fill="currentColor" />
      <circle cx="50" cy="82" r="2.5" fill="currentColor" />
      <circle cx="18" cy="50" r="2.5" fill="currentColor" />
      <circle cx="82" cy="50" r="2.5" fill="currentColor" />
      <circle cx="27" cy="27" r="2.5" fill="currentColor" />
      <circle cx="73" cy="27" r="2.5" fill="currentColor" />
      <circle cx="27" cy="73" r="2.5" fill="currentColor" />
      <circle cx="73" cy="73" r="2.5" fill="currentColor" />
    </svg>
  );
}

/**
 * Traditional Sankranthi Sugarcane (చెరకు గడలు) & Paddy (వరి కంకులు) Motif
 */
export function SankranthiSugarcane({ className = 'w-8 h-8 text-amber-400' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Sugarcane stalks crossed */}
      <path d="M18 58 L46 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M46 58 L18 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      
      {/* Cane Rings */}
      <line x1="23" y1="49" x2="28" y2="46" stroke="currentColor" strokeWidth="2" />
      <line x1="29" y1="38" x2="34" y2="35" stroke="currentColor" strokeWidth="2" />
      <line x1="35" y1="27" x2="40" y2="24" stroke="currentColor" strokeWidth="2" />
      
      <line x1="41" y1="49" x2="36" y2="46" stroke="currentColor" strokeWidth="2" />
      <line x1="35" y1="38" x2="30" y2="35" stroke="currentColor" strokeWidth="2" />
      <line x1="29" y1="27" x2="24" y2="24" stroke="currentColor" strokeWidth="2" />

      {/* Sugarcane Leaves at top */}
      <path d="M46 6 C52 4, 56 10, 58 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 6 C12 4, 8 10, 6 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M46 6 C42 2, 38 4, 34 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 6 C22 2, 26 4, 30 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Traditional Sankranthi Pongal Pot (పొంగలి కుండ / సంక్రాంతి కుండ) Motif
 */
export function SankranthiPot({ className = 'w-8 h-8 text-amber-300' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Pot body */}
      <ellipse cx="32" cy="42" rx="20" ry="16" stroke="currentColor" strokeWidth="2.5" />
      <path d="M22 26 C22 26, 20 22, 24 20 C28 18, 36 18, 40 20 C44 22, 42 26, 42 26" stroke="currentColor" strokeWidth="2" />
      
      {/* Overflowing sweet pongal froth */}
      <path d="M24 20 C24 14, 32 12, 32 12 C32 12, 40 14, 40 20" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.4" />
      <path d="M28 22 L28 28 M36 22 L36 28" stroke="currentColor" strokeWidth="1.5" />

      {/* Decorative dots / pasupu kumkuma */}
      <circle cx="32" cy="38" r="3" fill="currentColor" />
      <circle cx="24" cy="42" r="2" fill="currentColor" />
      <circle cx="40" cy="42" r="2" fill="currentColor" />
    </svg>
  );
}

/**
 * Traditional Sankranthi Kite (గాలిపటం) Motif
 */
export function SankranthiKite({ className = 'w-8 h-8 text-amber-300' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Diamond Kite */}
      <polygon points="32,6 56,32 32,54 8,32" stroke="currentColor" strokeWidth="2.5" fill="currentColor" fillOpacity="0.15" />
      <line x1="32" y1="6" x2="32" y2="54" stroke="currentColor" strokeWidth="2" />
      <path d="M8 32 C20 44, 44 44, 56 32" stroke="currentColor" strokeWidth="2" />
      
      {/* Tail */}
      <polygon points="32,54 26,62 38,62" fill="currentColor" />
    </svg>
  );
}

/**
 * Symmetrical Muggu Floral Divider
 */
export function MugguDivider({ className = 'text-amber-600/40 my-3' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <div className="h-[1px] bg-gradient-to-r from-transparent via-current to-current flex-1 max-w-[120px]"></div>
      <MugguMandala className="w-5 h-5 text-amber-600/70 shrink-0" />
      <div className="h-[1px] bg-gradient-to-l from-transparent via-current to-current flex-1 max-w-[120px]"></div>
    </div>
  );
}
