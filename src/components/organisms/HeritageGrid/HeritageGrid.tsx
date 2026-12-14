'use client';

import { useMemo, useRef, useState } from 'react';
import { Button, Heading, Text } from '@/components/atoms';
import { HeritageCard, SearchForm, type HeritageCardProps } from '@/components/molecules';
import { matchesQuery } from '@/lib/search';
import styles from './HeritageGrid.module.css';

export type HeritageGridItem = Omit<HeritageCardProps, 'headingLevel' | 'imageSizes' | 'priority'> & {
  /** Unique key, usually the site slug. */
  id: string;
  /** Extra words that should match a search but are not shown on the card. */
  keywords?: string[];
};

export type HeritageGridProps = {
  items: HeritageGridItem[];
  /** Accessible name of the list, e.g. "Heritage sites". */
  label: string;
  /** Show the Search Form above the grid and filter as the visitor types. */
  searchable?: boolean;
  searchLabel?: string;
  /** Heading level of the card titles, to fit the page outline. */
  cardHeadingLevel?: 2 | 3;
};

const searchableText = (item: HeritageGridItem) =>
  [item.title, item.town, item.category, item.summary, ...(item.keywords ?? [])].join(' ');

/**
 * Heritage Grid organism: Search Form + a responsive grid of Heritage Cards + live result status.
 *
 * - The grid uses auto-fit columns (1 on phones, 2 on tablets, 3 on desktops) with no breakpoints.
 * - Results update while typing; a polite live region announces the count to screen readers.
 * - Every card is in the HTML from the build, so the content shows even before JavaScript runs.
 */
export function HeritageGrid({
  items,
  label,
  searchable = false,
  searchLabel = 'Search heritage sites',
  cardHeadingLevel = 3,
}: HeritageGridProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => items.filter((item) => matchesQuery(searchableText(item), query)),
    [items, query],
  );

  const trimmed = query.trim();
  const status =
    trimmed === ''
      ? `Showing all ${items.length} sites`
      : results.length === 0
        ? `No sites match “${trimmed}”`
        : `${results.length} of ${items.length} sites match “${trimmed}”`;

  function showAll() {
    setQuery('');
    // Keep keyboard focus in a sensible place after the button disappears.
    inputRef.current?.focus();
  }

  return (
    <div className={styles.root}>
      {searchable && (
        <div className={styles.toolbar}>
          <SearchForm
            label={searchLabel}
            placeholder="Island, lighthouse…"
            hint="Search by name, town or activity, for example “zipline” or “Bolinao”."
            value={query}
            onValueChange={setQuery}
            onSearch={setQuery}
            inputRef={inputRef}
          />
          <p className={styles.status} role="status">
            {status}
          </p>
        </div>
      )}

      {results.length > 0 ? (
        <ul className={styles.list} aria-label={label}>
          {results.map((item) => (
            <li key={item.id}>
              <HeritageCard
                title={item.title}
                href={item.href}
                town={item.town}
                category={item.category}
                icon={item.icon}
                summary={item.summary}
                image={item.image}
                headingLevel={cardHeadingLevel}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <Heading level={cardHeadingLevel} size="lg">
            No sites match “{trimmed}”
          </Heading>
          <Text tone="muted" measure>
            Try a town such as Bolinao, or an activity such as swimming or zipline.
          </Text>
          <Button variant="secondary" onClick={showAll}>
            Show all sites
          </Button>
        </div>
      )}
    </div>
  );
}
