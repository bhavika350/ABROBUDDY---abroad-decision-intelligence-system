import React from 'react';

export function LogoMark({ size = 36, className = "" }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="AbroBuddy Decision Intelligence Mark"
    >
      <defs>
        {/* Multi-stop gradient for the ascending decision trajectory */}
        <linearGradient id="abroVioletGrad" x1="10" y1="30" x2="30" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B7CFF" />
          <stop offset="60%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#55D6BE" />
        </linearGradient>
        <filter id="beaconGlow" x="18" y="2" width="22" height="22" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="1.5" result="glow" />
          <feComposite in="SourceGraphic" in2="glow" operator="over" />
        </filter>
      </defs>

      {/* Frame / Panel Container */}
      <rect x="2" y="2" width="36" height="36" rx="9" fill="#121A2B" stroke="#1E293B" strokeWidth="1.5" />

      {/* Subtle Coordinate Crosshairs */}
      <line x1="20" y1="7" x2="20" y2="33" stroke="#1E293B" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
      <line x1="7" y1="20" x2="33" y2="20" stroke="#1E293B" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />

      {/* Geometric Open Book Foundation */}
      {/* Left Page */}
      <path 
        d="M 9 27 C 13.5 25.5 17 27 20 29 L 20 22.5 C 17 20.5 13.5 19.5 9 20.5 Z" 
        fill="#8B7CFF" 
        fillOpacity="0.25"
        stroke="#8B7CFF" 
        strokeWidth="1.2" 
        strokeLinejoin="round"
      />
      {/* Right Page */}
      <path 
        d="M 31 27 C 26.5 25.5 23 27 20 29 L 20 22.5 C 23 20.5 26.5 19.5 31 20.5 Z" 
        fill="#8B7CFF" 
        fillOpacity="0.15"
        stroke="#8B7CFF" 
        strokeWidth="1.2" 
        strokeLinejoin="round"
      />

      {/* Continuous Student Journey Trajectory */}
      <path 
        d="M 20 24.5 C 15 18.5 21 14.5 27 10.5" 
        stroke="url(#abroVioletGrad)" 
        strokeWidth="2.2" 
        strokeLinecap="round"
      />

      {/* Intermediate Journey Waypoint Node */}
      <circle cx="17" cy="18" r="1.5" fill="#55D6BE" />

      {/* Decision Beacon / Destination Point */}
      <g filter="url(#beaconGlow)">
        <polygon 
          points="27,7 28.3,10.5 31.8,10.5 29,12.5 30.2,15.5 27,13.5 23.8,15.5 25,12.5 22.2,10.5 25.7,10.5" 
          fill="#55D6BE"
        />
        <circle cx="27" cy="11.2" r="1" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export default function Logo({ 
  variant = 'full', 
  size = 36, 
  className = "", 
  showTag = true 
}) {
  if (variant === 'mark') {
    return <LogoMark size={size} className={className} />;
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark size={size} />
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5 leading-none">
          <span className="font-extrabold text-xl tracking-tight text-white font-sans">
            Abro<span className="text-[#8B7CFF]">Buddy</span>
          </span>
          {showTag && (
            <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold tracking-widest uppercase bg-[#8B7CFF]/15 text-[#8B7CFF] border border-[#8B7CFF]/30">
              Atlas
            </span>
          )}
        </div>
        <p className="text-[10.5px] text-slate-400 font-medium tracking-wide mt-1">
          Decision Intelligence
        </p>
      </div>
    </div>
  );
}
