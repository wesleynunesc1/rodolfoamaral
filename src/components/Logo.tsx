import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'auto';
  className?: string;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'light',
  className = '',
  showSubtitle = true,
  size = 'md',
}) => {
  const isDarkBg = variant === 'dark';

  const scaleClasses = {
    sm: 'scale-90',
    md: 'scale-100',
    lg: 'scale-110 sm:scale-125',
  };

  return (
    <div className={`flex items-center gap-3 ${scaleClasses[size]} ${className}`}>
      {/* SVG Stylized Lungs + Spine Symbol */}
      <svg
        width="48"
        height="48"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform hover:scale-105 duration-300"
        aria-label="Logo Dr Rodolfo Amaral - Fisioterapia Pediátrica"
      >
        <defs>
          {/* Left Lung Gradient: Deep Teal -> Soft Mint */}
          <linearGradient id="leftLungGrad" x1="10" y1="10" x2="45" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E4640" />
            <stop offset="100%" stopColor="#7FB89F" />
          </linearGradient>

          {/* Right Lung Gradient: Sage Green -> Pale Chartreuse */}
          <linearGradient id="rightLungGrad" x1="55" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8FAE6E" />
            <stop offset="100%" stopColor="#D9E4A8" />
          </linearGradient>

          {/* Subtle Glow */}
          <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Left Lung Leaf / Organic Shape */}
        <path
          d="M 44,22 C 30,12 12,24 10,48 C 8,70 26,86 44,80 C 46,60 46,40 44,22 Z"
          fill="url(#leftLungGrad)"
        />
        {/* Left Lung Vein Lines */}
        <path
          d="M 42,28 Q 28,40 18,52 M 42,42 Q 30,52 22,62 M 42,56 Q 34,64 28,72"
          stroke={isDarkBg ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.6)'}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Right Lung Leaf / Organic Shape */}
        <path
          d="M 56,22 C 70,12 88,24 90,48 C 92,70 74,86 56,80 C 54,60 54,40 56,22 Z"
          fill="url(#rightLungGrad)"
        />
        {/* Right Lung Vein Lines */}
        <path
          d="M 58,28 Q 72,40 82,52 M 58,42 Q 70,52 78,62 M 58,56 Q 66,64 72,72"
          stroke={isDarkBg ? 'rgba(30,70,64,0.3)' : 'rgba(30,70,64,0.4)'}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Central Stylized Spine (Stacked Circles + Connecting Line) */}
        <line
          x1="50"
          y1="16"
          x2="50"
          y2="84"
          stroke={isDarkBg ? '#F7F6F2' : '#1E4640'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="50" cy="20" r="3.5" fill={isDarkBg ? '#F7F6F2' : '#1E4640'} />
        <circle cx="50" cy="32" r="3.5" fill={isDarkBg ? '#D9E4A8' : '#7FB89F'} />
        <circle cx="50" cy="44" r="3.5" fill={isDarkBg ? '#F7F6F2' : '#1E4640'} />
        <circle cx="50" cy="56" r="3.5" fill={isDarkBg ? '#D9E4A8' : '#8FAE6E'} />
        <circle cx="50" cy="68" r="3.5" fill={isDarkBg ? '#F7F6F2' : '#1E4640'} />
        <circle cx="50" cy="80" r="3.5" fill={isDarkBg ? '#7FB89F' : '#1E4640'} />
      </svg>

      {/* Brand Text Block */}
      <div className="flex flex-col">
        <span
          className={`font-black tracking-tight text-lg sm:text-xl leading-none ${
            isDarkBg ? 'text-[#F7F6F2]' : 'text-[#1E4640]'
          }`}
        >
          Dr. Rodolfo Amaral
        </span>
        <span
          className={`font-semibold text-xs sm:text-sm tracking-wide mt-0.5 ${
            isDarkBg ? 'text-[#7FB89F]' : 'text-[#1E4640]/90'
          }`}
        >
          Fisioterapia Pediátrica
        </span>
        {showSubtitle && (
          <span
            className={`hidden sm:block text-[10px] sm:text-[11px] font-medium tracking-tight mt-0.5 ${
              isDarkBg ? 'text-[#D9E4A8]/80' : 'text-[#1E4640]/70'
            }`}
          >
            Neuropediatria | Osteopatia | Respiratória
          </span>
        )}
      </div>
    </div>
  );
};
