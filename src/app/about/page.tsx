import type { Metadata } from 'next';
import { Button, Heading, Text } from '@/components/atoms';
import { imageCredits } from '@/content/image-credits';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About',
  description:
    'How the Pangasinan Heritage Showcase is built to load fast on mobile data and to be usable by everyone.',
};

/** About page: purpose, performance and accessibility commitments, credits. */
export default function AboutPage() {
  return (
    <main id="main" className={`container ${styles.main}`}>
      <header className={styles.intro}>
        <Heading level={1}>About this showcase</Heading>
        <Text size="lg" tone="muted" measure>
          The Pangasinan Heritage Showcase introduces three of the province&apos;s best-known places.
          It is built to work on any phone, even on slow mobile data, and to be usable by everyone.
        </Text>
      </header>

      <section className={styles.section} aria-labelledby="speed-title">
        <Heading level={2} size="xl" id="speed-title">
          Built for slow connections
        </Heading>
        <ul className={styles.list}>
          <li>
            Every page is built ahead of time as plain HTML, so it arrives ready to read instead of
            being assembled in your browser.
          </li>
          <li>
            Images come in modern formats (AVIF or WebP) at the size your screen needs, and only load
            when you scroll near them.
          </li>
          <li>
            Body text uses your phone&apos;s own font, so there is no font to download. Headings use
            one small font file.
          </li>
          <li>Pages never download other pages in the background, which saves mobile data.</li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="access-title">
        <Heading level={2} size="xl" id="access-title">
          Accessible to everyone
        </Heading>
        <Text measure>
          The site is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level
          AA.
        </Text>
        <ul className={styles.list}>
          <li>Text and controls meet minimum color contrast; every color pair is checked when the site is built.</li>
          <li>Everything works with a keyboard, with a clearly visible focus outline.</li>
          <li>A skip link jumps straight to the main content.</li>
          <li>Images have text descriptions, and headings follow a logical order for screen readers.</li>
          <li>Animations switch off when your device is set to reduce motion.</li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="build-title">
        <Heading level={2} size="xl" id="build-title">
          How it is made
        </Heading>
        <Text measure>
          The site is built with Next.js 14 and exported as static files that any web host can serve.
          Its interface comes from a small component library organized with Brad Frost&apos;s Atomic
          Design: atoms such as buttons and icons, molecules such as the heritage card, and organisms
          such as the header navigation.
        </Text>
        <div>
          <Button href="/design-system/" variant="secondary">
            Browse the design system
          </Button>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="credits-title">
        <Heading level={2} size="xl" id="credits-title">
          Sources and credits
        </Heading>
        <Text measure>
          Facts about each site come from the sources listed on its page and were checked in October
          2026. Fees, schedules and access can change, so confirm them with the local tourism office
          before your trip.
        </Text>
        <Text measure>
          The photos come from Wikimedia Commons and are used under the Creative Commons
          Attribution-ShareAlike 4.0 license. Each was cropped and resized for this site, and the
          changed versions are shared under the same license.
        </Text>
        <ul className={styles.list}>
          {imageCredits.map((credit) => (
            <li key={credit.image}>
              {credit.usedFor}: &ldquo;<a href={credit.sourceUrl}>{credit.title}</a>&rdquo; by{' '}
              {credit.author}, <a href={credit.licenseUrl}>{credit.license}</a>
            </li>
          ))}
        </ul>
        <Text measure>
          The Balungao Hot Spring image is a placeholder illustration, and the icons are original
          artwork drawn for this project. The display font is Archivo by Omnibus-Type, used under
          the SIL Open Font License 1.1.
        </Text>
        <Text measure>
          This is a student project for Activity 1.1 at Urdaneta City University. It is not an
          official website of the Provincial Government of Pangasinan.
        </Text>
      </section>
    </main>
  );
}
