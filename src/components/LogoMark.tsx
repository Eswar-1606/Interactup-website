import React from 'react';

interface LogoMarkProps {
  width?: number;
  height?: number;
  className?: string;
}

export const LogoMark: React.FC<LogoMarkProps> = ({
  width = 44,
  height = 28,
  className = '',
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 44 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2.5" />
    <path
      d="M22 3C28.0751 3 33 7.92487 33 14C33 20.0751 28.0751 25 22 25"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <circle cx="14" cy="14" r="4" fill="currentColor" />
    <path
      d="M38 6V22"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const MonumentalWordmark: React.FC = () => (
  <div className="w-full overflow-hidden select-none pointer-events-none pt-2">
    <svg
      viewBox="0 0 1200 220"
      className="w-full h-auto block text-wordmark-gray opacity-70"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      <text
        x="50%"
        y="190"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="225"
        letterSpacing="-0.04em"
      >
        interactup
      </text>
    </svg>
  </div>
);
