import type { Metadata } from 'next';
import { Heading, Text } from '@/components/atoms';
import { ButtonDoc } from './_components/sections/ButtonDoc';
import { ColorTokensDoc } from './_components/sections/ColorTokensDoc';
import { HeaderNavDoc } from './_components/sections/HeaderNavDoc';
import { HeritageCardDoc } from './_components/sections/HeritageCardDoc';
import { HeritageGridDoc } from './_components/sections/HeritageGridDoc';
import { IconDoc } from './_components/sections/IconDoc';
import { ImageDoc } from './_components/sections/ImageDoc';
import { LayoutDoc } from './_components/sections/LayoutDoc';
import { NavItemDoc } from './_components/sections/NavItemDoc';
import { SearchFormDoc } from './_components/sections/SearchFormDoc';
import { TypographyDoc } from './_components/sections/TypographyDoc';
import styles from './_components/docs.module.css';

export const metadata: Metadata = {
  title: 'Design system',
  description:
    'Asin, the design system behind the Pangasinan Heritage Showcase: design tokens and components.',
  robots: { index: false },
};

const contents = [
  {
    level: 'Atoms',
    items: [
      { href: '#color-tokens', label: 'Color Tokens' },
      { href: '#typography', label: 'Typography' },
      { href: '#button', label: 'Button' },
      { href: '#icon', label: 'Icon' },
      { href: '#image', label: 'Image' },
    ],
  },
  {
    level: 'Molecules',
    items: [
      { href: '#heritage-card', label: 'Heritage Card' },
      { href: '#search-form', label: 'Search Form' },
      { href: '#nav-item', label: 'Navigation Item' },
    ],
  },
  {
    level: 'Organisms',
    items: [
      { href: '#heritage-grid', label: 'Heritage Grid' },
      { href: '#header-nav', label: 'Header Navigation' },
    ],
  },
  {
    level: 'Foundations',
    items: [{ href: '#layout', label: 'Spacing and layout' }],
  },
];

/**
 * Living style guide. Every example is rendered by the same components and tokens
 * the public pages use, so the documentation cannot drift from the code.
 */
export default function DesignSystemPage() {
  return (
    <main id="main" className={`container ${styles.page}`}>
      <header className={styles.intro}>
        <Heading level={1}>Asin design system</Heading>
        <Text size="lg" tone="muted">
          Asin is the Filipino word for salt, and Pangasinan takes its name from{' '}
          <i>panag asinan</i>, the place where salt is made. This is the living style guide for the
          Pangasinan Heritage Showcase.
        </Text>
      </header>

      <nav aria-labelledby="contents-title" className={styles.contents}>
        <Heading level={2} size="lg" id="contents-title">
          On this page
        </Heading>
        <div className={styles.contentsGroups}>
          {contents.map((group) => (
            <div key={group.level} className={styles.contentsGroup}>
              <h3>{group.level}</h3>
              <ul className={styles.contentsList}>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <ColorTokensDoc />
      <TypographyDoc />
      <ButtonDoc />
      <IconDoc />
      <ImageDoc />
      <HeritageCardDoc />
      <SearchFormDoc />
      <NavItemDoc />
      <HeritageGridDoc />
      <HeaderNavDoc />
      <LayoutDoc />
    </main>
  );
}
