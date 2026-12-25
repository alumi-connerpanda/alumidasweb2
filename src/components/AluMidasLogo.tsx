import React from 'react';

interface AluMidasLogoProps {
  className?: string;
  variant?: 'light' | 'dark'; // 'light' for dark backgrounds, 'dark' for light backgrounds
  height?: number | string;
}

/**
 * Official ALU MIDAS (PVT) LTD Brand Logo
 * Uses the exact uploaded AM monogram emblem (logo2.3_4fe06cf4.png) next to
 * the unchanged condensed "ALU MIDAS" wordmark.
 */
export const AluMidasLogo: React.FC<AluMidasLogoProps> = ({
  className = '',
  variant = 'dark',
  height = 40,
}) => {
  // Deep Navy: #0B1340 | Golden Yellow: #FFCC00
  const navyColor = '#0B1340';
  const yellowColor = '#FFCC00';
  const numericHeight = typeof height === 'number' ? height : parseFloat(String(height)) || 40;
  const wordmarkHeight = Math.round(numericHeight * 0.72);
  const gapPx = Math.max(6, Math.round(numericHeight * 0.16));

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      style={{ gap: `${gapPx}px` }}
      aria-label="ALU MIDAS (PVT) LTD"
    >
      {/* Uploaded Official Logo Emblem (original proportions, colours & transparency preserved) */}
      <img
        src="/assets/aistudio/logo2.3_4fe06cf4.png"
        alt="ALU MIDAS"
        style={{ height: typeof height === 'number' ? `${height}px` : height }}
        className="w-auto object-contain shrink-0 block"
        referrerPolicy="no-referrer"
      />

      {/* Exact Unchanged 'ALU MIDAS' Wordmark */}
      <svg
        viewBox="0 0 490 120"
        style={{ height: `${wordmarkHeight}px`, width: 'auto' }}
        className="overflow-visible shrink-0 block"
        aria-hidden="true"
      >
        {/* Navy Solid Block for 'ALU' */}
        <rect
          x="0"
          y="2"
          width="190"
          height="115"
          fill={variant === 'light' ? '#0F1E5C' : navyColor}
          rx="2"
        />
        {/* ALU Text in Clean Bold White Condensed Lettering */}
        <text
          x="95"
          y="88"
          fill="#FFFFFF"
          fontFamily="'Oswald', 'Plus Jakarta Sans', Arial, sans-serif"
          fontWeight="700"
          fontSize="82"
          letterSpacing="10"
          textAnchor="middle"
        >
          ALU
        </text>

        {/* MIDAS Text in Bold Golden Yellow Condensed Lettering */}
        <text
          x="212"
          y="88"
          fill={yellowColor}
          fontFamily="'Oswald', 'Plus Jakarta Sans', Arial, sans-serif"
          fontWeight="700"
          fontSize="82"
          letterSpacing="6"
          textAnchor="start"
        >
          MIDAS
        </text>
      </svg>
    </div>
  );
};
export default AluMidasLogo;
