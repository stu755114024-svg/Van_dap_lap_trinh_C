import React from 'react';

interface SnowflakeSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  kind: 'crystal' | 'dot';
}

const SNOWFLAKES: SnowflakeSpec[] = [
  { left: '2%', size: 15, duration: '14s', delay: '-2s', color: '#38BDF8', kind: 'crystal' },
  { left: '6%', size: 7, duration: '18s', delay: '-9s', color: '#60A5FA', kind: 'dot' },
  { left: '10%', size: 14, duration: '16s', delay: '-11s', color: '#64748B', kind: 'crystal' },
  { left: '15%', size: 8, duration: '20s', delay: '-5s', color: '#38BDF8', kind: 'dot' },
  { left: '20%', size: 16, duration: '15s', delay: '-13s', color: '#0284C7', kind: 'crystal' },
  { left: '25%', size: 7, duration: '21s', delay: '-7s', color: '#94A3B8', kind: 'dot' },
  { left: '31%', size: 14, duration: '17s', delay: '-15s', color: '#38BDF8', kind: 'crystal' },
  { left: '36%', size: 8, duration: '19s', delay: '-3s', color: '#60A5FA', kind: 'dot' },
  { left: '42%', size: 15, duration: '15s', delay: '-10s', color: '#64748B', kind: 'crystal' },
  { left: '48%', size: 7, duration: '22s', delay: '-13s', color: '#38BDF8', kind: 'dot' },
  { left: '53%', size: 16, duration: '14s', delay: '-6s', color: '#0284C7', kind: 'crystal' },
  { left: '59%', size: 8, duration: '20s', delay: '-17s', color: '#64748B', kind: 'dot' },
  { left: '64%', size: 14, duration: '16s', delay: '-8s', color: '#38BDF8', kind: 'crystal' },
  { left: '70%', size: 7, duration: '18s', delay: '-1s', color: '#60A5FA', kind: 'dot' },
  { left: '75%', size: 16, duration: '15s', delay: '-12s', color: '#64748B', kind: 'crystal' },
  { left: '81%', size: 8, duration: '19s', delay: '-4s', color: '#38BDF8', kind: 'dot' },
  { left: '86%', size: 14, duration: '17s', delay: '-14s', color: '#0284C7', kind: 'crystal' },
  { left: '91%', size: 7, duration: '21s', delay: '-7s', color: '#60A5FA', kind: 'dot' },
  { left: '96%', size: 15, duration: '16s', delay: '-11s', color: '#38BDF8', kind: 'crystal' },
];

export const SnowfallOverlay: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden no-print"
    >
      {SNOWFLAKES.map((flake, idx) =>
        flake.kind === 'dot' ? (
          <span
            key={idx}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${flake.color}`,
              boxShadow: `0 0 6px ${flake.color}88`,
              animationName: 'noel-snow-fall',
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
            }}
            className="noel-snowflake absolute -top-4 rounded-full"
          />
        ) : (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            width={flake.size}
            height={flake.size}
            style={{
              left: flake.left,
              color: flake.color,
              filter: 'drop-shadow(0 1px 1px rgba(15, 23, 42, 0.14))',
              animationName: 'noel-snow-fall',
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
            }}
            className="noel-snowflake absolute -top-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 2v20M4.93 6l14.14 12M19.07 6 4.93 18" />
          </svg>
        )
      )}
    </div>
  );
};

export const NoelBrandMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12 2.5 6.8 9.2h3.1L5.2 15h4.2l-3.6 4.8h12.4L14.6 15h4.2l-4.7-5.8h3.1L12 2.5Z"
      fill="#166534"
    />
    <rect x="10.8" y="19.5" width="2.4" height="2.6" rx="0.6" fill="#92400E" />
    <circle cx="12" cy="2.6" r="1.4" fill="#D97706" />
    <circle cx="10.2" cy="11.6" r="1.05" fill="#BE123C" />
    <circle cx="13.9" cy="15.8" r="1.05" fill="#BE123C" />
  </svg>
);

export const NoelHollyAccent: React.FC<{ className?: string }> = ({ className = 'w-6 h-4' }) => (
  <svg viewBox="0 0 32 20" fill="none" aria-hidden="true" className={className}>
    <path d="M15 11C11 6 5 5 2 8c3 2 5 5 11 4.5" fill="#166534" />
    <path d="M17 11c4-5 10-6 13-3-3 2-5 5-11 4.5" fill="#15803D" />
    <circle cx="16" cy="12" r="2.2" fill="#9F1239" />
    <circle cx="13.6" cy="14" r="1.8" fill="#BE123C" />
    <circle cx="18.3" cy="14" r="1.8" fill="#BE123C" />
  </svg>
);

export const NoelSantaHat: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path d="M4.5 16.5C5 10 9.5 6 15.5 6.5c2 .2 3.2 1.2 3.6 2.8-3.8-.3-5.2 2-5.6 7.2H4.5Z" fill="#BE123C" />
    <rect x="3.5" y="16" width="12.5" height="3.2" rx="1.6" fill="#FFFDF9" stroke="#E6DDD0" strokeWidth="1" />
    <circle cx="19.3" cy="10.2" r="2" fill="#FFFDF9" stroke="#E6DDD0" strokeWidth="1" />
  </svg>
);

export const NoelGiftIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <rect x="4" y="10" width="16" height="10.5" rx="1.6" fill="#9F1239" />
    <rect x="3" y="7" width="18" height="3.5" rx="1.1" fill="#BE123C" />
    <rect x="10.8" y="7" width="2.4" height="13.5" fill="#F59E0B" />
    <path d="M12 7c-1.8-2.6-4.6-2.4-4.6-.5 0 1.2 2.1 1.3 4.6.5Zm0 0c1.8-2.6 4.6-2.4 4.6-.5 0 1.2-2.1 1.3-4.6.5Z" fill="#D97706" />
  </svg>
);

/**
 * Calm, minimalist stationary vignette (Santa + wrapped gifts + tiny pine tree on snowy hill)
 * Placed strictly in peripheral sidebar space so active reading stays distraction-free.
 */
export const NoelFestiveCorner: React.FC<{ className?: string }> = ({ className = 'w-full h-auto' }) => (
  <svg
    viewBox="0 0 260 84"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Subtle winter dusk sky backdrop */}
    <rect x="0" y="0" width="260" height="84" rx="10" fill="#F8F3E9" />

    {/* Tiny distant stars */}
    <circle cx="28" cy="18" r="1.2" fill="#D97706" opacity="0.55" />
    <circle cx="88" cy="13" r="1" fill="#D97706" opacity="0.45" />
    <circle cx="182" cy="16" r="1.3" fill="#D97706" opacity="0.5" />
    <circle cx="234" cy="22" r="1" fill="#D97706" opacity="0.4" />

    {/* Soft snowy hills */}
    <path d="M0 66c36-10 74-9 112 0 42 10 88 2 148-6v24H0V66Z" fill="#EFE8DA" />
    <path d="M0 72c54-7 104-2 154 4 38 4 72-1 106-7v15H0V72Z" fill="#FFFDF9" />

    {/* Small pine tree on the left */}
    <path d="M40 22 28 40h6.2L24 55h8l-5.5 11h27L48 55h8L45.8 40H52L40 22Z" fill="#166534" />
    <rect x="37.8" y="66" width="4.4" height="5" rx="0.8" fill="#92400E" />
    <circle cx="40" cy="21" r="2.2" fill="#D97706" />
    <circle cx="36" cy="44" r="1.7" fill="#BE123C" />
    <circle cx="45" cy="52" r="1.7" fill="#F59E0B" />
    <circle cx="34" cy="59" r="1.7" fill="#BE123C" />

    {/* Minimalist Santa Claus in the center */}
    {/* Coat */}
    <path d="M107 69c0-11 7-19 16-19s16 8 16 19H107Z" fill="#9F1239" />
    {/* Coat white trim */}
    <rect x="106" y="66.5" width="34" height="3.5" rx="1.75" fill="#FFFDF9" />
    {/* Belt */}
    <rect x="109" y="59" width="28" height="3.2" fill="#1C241E" />
    <rect x="120.2" y="58.4" width="5.6" height="4.4" rx="0.8" fill="#D97706" />
    {/* Face */}
    <circle cx="123" cy="39.5" r="8.5" fill="#FDE4CF" />
    {/* Cheeks & eyes */}
    <circle cx="119.5" cy="38.5" r="0.9" fill="#1C241E" />
    <circle cx="126.5" cy="38.5" r="0.9" fill="#1C241E" />
    <circle cx="117.5" cy="41" r="1.5" fill="#FDA4AF" opacity="0.7" />
    <circle cx="128.5" cy="41" r="1.5" fill="#FDA4AF" opacity="0.7" />
    {/* Fluffy white beard */}
    <path d="M113.5 41.5c1.5 6.8 5.2 10.5 9.5 10.5s8-3.7 9.5-10.5c-2.8 1.4-6.2 1.8-9.5 1.8s-6.7-.4-9.5-1.8Z" fill="#FFFDF9" stroke="#E6DDD0" strokeWidth="0.8" />
    {/* Nose */}
    <circle cx="123" cy="40.5" r="1.6" fill="#E11D48" />
    {/* Santa Hat */}
    <path d="M114 34c1-6.5 6-10.5 12-9.5 3.6.6 6.2 2.4 7.8 5.2-3.2-.6-6.2.8-6.8 4.3H114Z" fill="#BE123C" />
    <rect x="113" y="32.5" width="16" height="3.6" rx="1.8" fill="#FFFDF9" stroke="#E6DDD0" strokeWidth="0.7" />
    <circle cx="135.2" cy="30.8" r="2.6" fill="#FFFDF9" stroke="#E6DDD0" strokeWidth="0.7" />

    {/* Gift Box 1 (Crimson with gold ribbon) */}
    <rect x="166" y="51" width="22" height="19" rx="2" fill="#9F1239" />
    <rect x="164.5" y="48.5" width="25" height="4.2" rx="1.2" fill="#BE123C" />
    <rect x="175.4" y="48.5" width="3.2" height="21.5" fill="#F59E0B" />
    <path d="M177 48.5c-2.2-3.4-5.8-3.2-5.8-.7 0 1.5 2.7 1.6 5.8.7Zm0 0c2.2-3.4 5.8-3.2 5.8-.7 0 1.5-2.7 1.6-5.8.7Z" fill="#D97706" />

    {/* Gift Box 2 (Pine green with warm cream/gold ribbon) */}
    <rect x="195" y="56" width="18" height="14" rx="1.8" fill="#166534" />
    <rect x="194" y="54" width="20" height="3.6" rx="1" fill="#15803D" />
    <rect x="202.6" y="54" width="2.8" height="16" fill="#FDE68A" />
    <path d="M204 54c-1.7-2.6-4.4-2.5-4.4-.5 0 1.1 2.1 1.2 4.4.5Zm0 0c1.7-2.6 4.4-2.5 4.4-.5 0 1.1-2.1 1.2-4.4.5Z" fill="#F59E0B" />
  </svg>
);
