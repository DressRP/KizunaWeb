import React from 'react';

export const Logo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 140" className={className} xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(0, 5)">
      {/* Connection Lines */}
      <line x1="50" y1="15" x2="85" y2="50" stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" />
      <line x1="85" y1="50" x2="50" y2="85" stroke="#0077C8" strokeWidth="4" strokeLinecap="round" />
      <line x1="50" y1="85" x2="15" y2="50" stroke="#00AEEF" strokeWidth="4" strokeLinecap="round" />
      <line x1="15" y1="50" x2="50" y2="15" stroke="#00E5FF" strokeWidth="4" strokeLinecap="round" />

      {/* Central 'K' */}
      <path d="M40 30 L40 70" stroke="#00E5FF" strokeWidth="6" strokeLinecap="round" />
      <path d="M60 30 L40 50 L60 70" stroke="#00AEEF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

      {/* Circle Nodes */}
      <circle cx="50" cy="15" r="7" fill="#00E5FF" />
      <circle cx="85" cy="50" r="7" fill="#00E5FF" />
      <circle cx="15" cy="50" r="7" fill="#0077C8" />
      <circle cx="50" cy="85" r="7" fill="#00AEEF" />

      {/* Map Pin */}
      <path d="M50 96 C 44 96 39 101 39 107 C 39 116 50 125 50 125 C 50 125 61 116 61 107 C 61 101 56 96 50 96 Z" fill="#00AEEF" />
      <circle cx="50" cy="104" r="3.5" fill="#1a1a1a" />
      
      {/* Ripple/Target circles below the pin */}
      <ellipse cx="50" cy="128" rx="12" ry="3" fill="none" stroke="#00E5FF" strokeWidth="1" />
      <ellipse cx="50" cy="128" rx="22" ry="5" fill="none" stroke="#00E5FF" strokeWidth="0.75" opacity="0.7" />
      <ellipse cx="50" cy="128" rx="32" ry="7" fill="none" stroke="#00E5FF" strokeWidth="0.5" opacity="0.4" />
    </g>
  </svg>
);
