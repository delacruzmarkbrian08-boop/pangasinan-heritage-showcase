/**
 * The site mark: a limestone islet on the water, with the sun.
 * Decorative: the site name next to it is the accessible name of the home link.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" style={{ fill: 'var(--color-surface-inverse)' }} />
      <circle cx="25" cy="7" r="2.3" style={{ fill: 'var(--color-marker)' }} />
      <path
        d="M12 22V18.4C9 18.4 6.5 16.8 6.5 14.2C6.5 11 10.6 9 16 9S25.5 11 25.5 14.2C25.5 16.8 23 18.4 20 18.4V22Z"
        style={{ fill: 'var(--color-bg)' }}
      />
      <rect x="5" y="22" width="22" height="2.2" rx="1.1" style={{ fill: 'var(--color-accent-inverse)' }} />
    </svg>
  );
}
