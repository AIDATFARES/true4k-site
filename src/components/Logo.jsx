'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Navy tile with a white play triangle and a red 4K bar (same drawing as public/brand/true4k-mark.svg). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="10" fill="#16305c" />
      <path d="M22 15l24 14-24 14z" fill="#ffffff" />
      <rect x="14" y="48" width="36" height="6" rx="3" fill="#e03131" />
    </svg>
  );
}

/** True4K logo → homepage (on the homepage it scrolls back to the top). */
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
    <Link href="/" className="mi-logo" aria-label="True4K home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">True</span>
        <span className="mi-logo__sub">4K</span>
      </span>
    </Link>
  );
}
