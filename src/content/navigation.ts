import type { HeaderNavLink } from '@/components/organisms/HeaderNav';

/** Site-wide navigation, shared by the header and the footer. */
export const mainNavigation: HeaderNavLink[] = [
  { href: '/', label: 'Heritage sites', match: ['/sites'] },
  { href: '/about/', label: 'About' },
  { href: '/design-system/', label: 'Design system' },
];

export const siteName = 'Pangasinan Heritage';
