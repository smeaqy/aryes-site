export function LogoMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lg-mark" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9b7bff" />
          <stop offset="0.55" stopColor="#6d5cff" />
          <stop offset="1" stopColor="#31d9ef" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#lg-mark)" />
      <path d="M20.4 8.2 32 31.8h-6.2L20 18.6l-5.8 13.2H8L18.4 8.2h2Z" fill="#070912" />
      <path d="M21.1 16.6 25 24.4h-6.6l2.7-7.8Z" fill="url(#lg-mark)" />
    </svg>
  );
}

export function Logo({ size = 36 }) {
  return (
    <span className="brand">
      <LogoMark size={size} />
      <span className="brand-text">
        <span className="brand-name">ARYES</span>
        <span className="brand-sub">CLIENT</span>
      </span>
    </span>
  );
}

export function DiscordIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.93-1.53.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.3 18.3 0 0 0-5.4 0c-.16-.39-.4-.87-.62-1.25a.08.08 0 0 0-.08-.04c-1.71.3-3.35.82-4.93 1.53a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06c0 .02.01.04.03.05a19.9 19.9 0 0 0 6.05 3.06.08.08 0 0 0 .08-.03c.47-.64.89-1.32 1.25-2.03a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.88-.9.08.08 0 0 1 0-.13c.13-.1.26-.2.38-.31a.07.07 0 0 1 .08-.01c3.94 1.8 8.2 1.8 12.1 0a.07.07 0 0 1 .08 0c.12.12.25.22.38.32a.08.08 0 0 1 0 .13c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.11c.37.7.79 1.39 1.25 2.03a.08.08 0 0 0 .08.03 19.8 19.8 0 0 0 6.06-3.06.08.08 0 0 0 .03-.05c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.22 0 2.18 1.1 2.16 2.42 0 1.34-.94 2.42-2.16 2.42Z" />
    </svg>
  );
}

function Svg({ size = 22, children, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function ArrowRightIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function CheckIcon({ size = 16 }) {
  return (
    <Svg size={size} className="ico-check">
      <path d="m5 12.5 4.2 4.2L19 7" />
    </Svg>
  );
}

export function BoltIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />
    </Svg>
  );
}

export function HudIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M8 9v11" />
    </Svg>
  );
}

export function CrosshairIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="7" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </Svg>
  );
}

export function GaugeIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M4.5 17a8.5 8.5 0 1 1 15 0" />
      <path d="m12 13 4-4" />
      <circle cx="12" cy="13" r="1.2" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function RefreshIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M20 11a8 8 0 0 0-14.6-3.6L4 9" />
      <path d="M4 4v5h5" />
      <path d="M4 13a8 8 0 0 0 14.6 3.6L20 15" />
      <path d="M20 20v-5h-5" />
    </Svg>
  );
}

export function KeyIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 8-8M17 6l3 3M14 9l2.2 2.2" />
    </Svg>
  );
}

export function ChatIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3.5 21l1.4-5A8.5 8.5 0 1 1 21 12Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </Svg>
  );
}

export function SparkIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M12 3.5 13.9 9l5.6 2-5.6 2L12 18.5 10.1 13l-5.6-2 5.6-2L12 3.5Z" />
    </Svg>
  );
}

export function ShieldIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M12 3 5 6v5.2c0 4.4 2.9 8.2 7 9.8 4.1-1.6 7-5.4 7-9.8V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </Svg>
  );
}
