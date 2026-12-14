import type { ReactNode } from 'react';
import { Heading, Text } from '@/components/atoms';
import styles from './docs.module.css';

type DocSectionProps = {
  id: string;
  /** Atomic Design level of the component documented in this section. */
  level: 'Foundation' | 'Atom' | 'Molecule' | 'Organism';
  title: string;
  /** When and where to use the component. */
  summary: string;
  children: ReactNode;
};

/** One documented component on the design-system page. */
export function DocSection({ id, level, title, summary, children }: DocSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.section}>
      <header className={styles.sectionHeader}>
        <div className={styles.titleRow}>
          <Heading level={2} id={`${id}-title`}>
            {title}
          </Heading>
          <span className={styles.level}>{level}</span>
        </div>
        <Text tone="muted" measure>
          {summary}
        </Text>
      </header>
      {children}
    </section>
  );
}

type SpecimenProps = {
  /** What this example demonstrates. */
  caption: string;
  /** Show the example on a dark surface. */
  dark?: boolean;
  /** Lay the examples out in a wrapping row instead of a column. */
  row?: boolean;
  id?: string;
  children: ReactNode;
};

/** A framed live example of a component. */
export function Specimen({ caption, dark = false, row = false, id, children }: SpecimenProps) {
  return (
    <figure className={styles.specimen} id={id}>
      <div className={styles.stage} data-dark={dark || undefined} data-row={row || undefined}>
        {children}
      </div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
