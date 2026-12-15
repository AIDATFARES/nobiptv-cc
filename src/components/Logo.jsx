'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: dark N with a coral play triangle on a flat cyan tile (same drawing as public/brand/nobiptv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="14" fill="#35d0e6" />
      <path d="M16 48V16h7l18 20V16h7v32h-7L23 28v20z" fill="#10191b" />
      <path d="M44 44l8 6-8 6z" fill="#ff7f6e" transform="translate(-4 -8) scale(0.9)" />
    </svg>
  );
}

/** NobIPTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="NobIPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Nob</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
