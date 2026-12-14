import type { Metadata, Viewport } from 'next';
import { HeaderNav } from '@/components/organisms';
import { mainNavigation, siteName } from '@/content/navigation';
import { palette, tokensToCss } from '@/tokens';
import { displayFont } from '@/tokens/fonts';
import { SiteFooter } from './_components/SiteFooter';
import './globals.css';

// Built once at build time. Inlined in <head> so the first paint never waits on a token stylesheet.
const designTokenCss = tokensToCss();

export const metadata: Metadata = {
  title: {
    default: 'Pangasinan Heritage Showcase',
    template: '%s | Pangasinan Heritage Showcase',
  },
  description:
    'Discover the heritage sites of Pangasinan, from the Hundred Islands to Cape Bolinao Lighthouse and Balungao Hot Spring.',
};

export const viewport: Viewport = {
  themeColor: palette.deep.value,
};

/**
 * Page template shared by every route: skip link, Header Navigation, the page, footer.
 */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={displayFont.variable}>
      <head>
        {/* Safe: the string is generated from our own token constants, never from user input. */}
        <style id="design-tokens" dangerouslySetInnerHTML={{ __html: designTokenCss }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <HeaderNav siteName={siteName} links={mainNavigation} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
