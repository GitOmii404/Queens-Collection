import React from 'react';

/**
 * SectionJharokha — Authentic Royal Rajasthani & Mughal Palace Architectural Framing
 * Features:
 *  - Intricate Geometric Jali (Lattice) Trellis Screen Pattern with 8-pointed star rosettes
 *  - Authentic Multifoil Cusped Scalloped Jharokha Arches
 *  - Royal Palace Flanking Pillars & Gold Filigree Accents
 *  - Placed strictly in the background (z-0) behind all product cards and foreground copy
 */
export default function SectionJharokha({ variant = 'hero', opacity = 0.30, className = '' }) {
  const strokeOpacity = Math.max(0.25, opacity);

  return (
    <div 
      className={`section-jharokha absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center transition-opacity duration-700 ${className}`}
      aria-hidden="true"
    >
      <svg 
        className="w-full h-full max-h-full object-cover" 
        viewBox="0 0 1440 900" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Authentic Royal Palace Jali Lattice Pattern */}
          <pattern id={`royalJaliGrid_${variant}`} width="44" height="44" patternUnits="userSpaceOnUse">
            {/* Interlocking Diamond Trellis */}
            <path d="M 0 22 L 22 0 L 44 22 L 22 44 Z" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.8" />
            
            {/* Center 8-pointed Rosette Flower */}
            <circle cx="22" cy="22" r="4.5" fill="none" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.85" />
            <path d="M 22 10 L 22 34 M 10 22 L 34 22" stroke="#F3E5AB" strokeWidth="0.8" strokeOpacity="0.75" />
            <path d="M 13 13 L 31 31 M 13 31 L 31 13" stroke="#D4AF37" strokeWidth="0.6" strokeOpacity="0.55" />
            
            {/* Corner Quarter Star Rosettes */}
            <circle cx="0" cy="0" r="3.5" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.75" />
            <circle cx="44" cy="0" r="3.5" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.75" />
            <circle cx="0" cy="44" r="3.5" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.75" />
            <circle cx="44" cy="44" r="3.5" fill="none" stroke="#D4AF37" strokeWidth="0.8" strokeOpacity="0.75" />
          </pattern>
        </defs>

        {/* HERO VARIANT: Majestic Jali Background Screen & Crown Multifoil Arch */}
        {variant === 'hero' && (
          <g opacity={strokeOpacity}>
            {/* Visible Royal Jali Lattice Screen Background */}
            <rect width="100%" height="100%" fill={`url(#royalJaliGrid_${variant})`} opacity="0.32" />

            {/* Top Crown Scalloped Multifoil Jharokha Arch */}
            <path 
              d="M 60 140 Q 220 40 380 90 Q 550 35 720 20 Q 890 35 1060 90 Q 1220 40 1380 140" 
              stroke="#D4AF37" 
              strokeWidth="1.8" 
              strokeOpacity="0.9" 
            />
            <path 
              d="M 80 155 Q 235 60 385 105 Q 550 50 720 38 Q 890 50 1055 105 Q 1205 60 1360 155" 
              stroke="#F3E5AB" 
              strokeWidth="1" 
              strokeDasharray="6 4" 
              strokeOpacity="0.75" 
            />

            {/* Left Palace Pillar */}
            <line x1="45" y1="0" x2="45" y2="900" stroke="#D4AF37" strokeWidth="1.8" strokeOpacity="0.85" />
            <line x1="60" y1="0" x2="60" y2="900" stroke="#E9C176" strokeWidth="1" strokeDasharray="8 6" strokeOpacity="0.65" />

            {/* Right Palace Pillar */}
            <line x1="1380" y1="0" x2="1380" y2="900" stroke="#E9C176" strokeWidth="1" strokeDasharray="8 6" strokeOpacity="0.65" />
            <line x1="1395" y1="0" x2="1395" y2="900" stroke="#D4AF37" strokeWidth="1.8" strokeOpacity="0.85" />
          </g>
        )}

        {/* QUEENS EDITS / NEW ARRIVALS VARIANT: Background Jali Screen with Flanking Columns */}
        {variant === 'edits' && (
          <g opacity={strokeOpacity}>
            {/* Subtle Daytime Gold Jali Screen across the background */}
            <rect width="100%" height="100%" fill={`url(#royalJaliGrid_${variant})`} opacity="0.25" />

            <line x1="45" y1="0" x2="45" y2="900" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="10 8" strokeOpacity="0.75" />
            <line x1="1395" y1="0" x2="1395" y2="900" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="10 8" strokeOpacity="0.75" />
            
            {/* Corner Jharokha Spandrel Brackets */}
            <path d="M 45 130 C 45 60 65 35 135 35" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.8" />
            <path d="M 1395 130 C 1395 60 1375 35 1305 35" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.8" />
          </g>
        )}

        {/* JEWELLERY CABINET VARIANT: Rich Gold Jali Screen over Dark Backdrop */}
        {variant === 'jewellery' && (
          <g opacity={strokeOpacity}>
            {/* Luminous Gold Jali Screen on Black */}
            <rect width="100%" height="100%" fill={`url(#royalJaliGrid_${variant})`} opacity="0.38" />

            {/* Vaulted Multifoil Jharokha Arch */}
            <path 
              d="M 50 160 Q 220 50 390 100 Q 550 45 720 30 Q 890 45 1050 100 Q 1220 50 1390 160" 
              stroke="#D4AF37" 
              strokeWidth="2" 
              strokeOpacity="0.9" 
            />
            <line x1="45" y1="0" x2="45" y2="900" stroke="#D4AF37" strokeWidth="1.8" strokeOpacity="0.85" />
            <line x1="1395" y1="0" x2="1395" y2="900" stroke="#D4AF37" strokeWidth="1.8" strokeOpacity="0.85" />
          </g>
        )}

        {/* CRAFT STORIES VARIANT: Textured Artisan Jali Screen */}
        {variant === 'craft' && (
          <g opacity={strokeOpacity}>
            <rect width="100%" height="100%" fill={`url(#royalJaliGrid_${variant})`} opacity="0.24" />
            <line x1="45" y1="0" x2="45" y2="900" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="8 6" strokeOpacity="0.7" />
            <line x1="1395" y1="0" x2="1395" y2="900" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="8 6" strokeOpacity="0.7" />
          </g>
        )}

        {/* PRIVÉ VARIANT: Deep Royal Gold Palace Vault Jali Screen */}
        {variant === 'prive' && (
          <g opacity={strokeOpacity}>
            <rect width="100%" height="100%" fill={`url(#royalJaliGrid_${variant})`} opacity="0.40" />
            <path 
              d="M 50 150 Q 220 45 390 95 Q 550 40 720 25 Q 890 40 1050 95 Q 1220 45 1390 150" 
              stroke="#D4AF37" 
              strokeWidth="2.2" 
              strokeOpacity="0.95" 
            />
            <line x1="45" y1="0" x2="45" y2="900" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.9" />
            <line x1="1395" y1="0" x2="1395" y2="900" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.9" />
          </g>
        )}

        {/* CONCIERGE VARIANT: Tailored Architectural Jali Screen */}
        {variant === 'concierge' && (
          <g opacity={strokeOpacity}>
            <rect width="100%" height="100%" fill={`url(#royalJaliGrid_${variant})`} opacity="0.25" />
            <line x1="45" y1="0" x2="45" y2="900" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.75" />
            <line x1="1395" y1="0" x2="1395" y2="900" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.75" />
          </g>
        )}
      </svg>
    </div>
  );
}
