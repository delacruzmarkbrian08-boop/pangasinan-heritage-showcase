import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Typography.module.css';

type HeadingLevel = 1 | 2 | 3 | 4;
export type HeadingSize = '4xl' | '3xl' | '2xl' | 'xl' | 'lg';

/** Each level has a matching default size, so most headings only need `level`. */
const defaultSizeForLevel: Record<HeadingLevel, HeadingSize> = {
  1: '3xl',
  2: '2xl',
  3: 'xl',
  4: 'lg',
};

export type HeadingProps = {
  /** Semantic level. Sets the tag (h1–h4) and the outline screen readers navigate by. */
  level: HeadingLevel;
  /** Visual size, independent of the level. Defaults to the size that matches the level. */
  size?: HeadingSize;
  /** `inverse` for light text on dark sections. */
  tone?: 'default' | 'inverse';
  id?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Heading atom. Separating `level` (meaning) from `size` (looks) keeps the
 * heading outline correct for assistive technology even when a design calls
 * for, say, an h2 that looks small.
 */
export function Heading({
  level,
  size = defaultSizeForLevel[level],
  tone = 'default',
  id,
  className,
  children,
}: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag id={id} className={cx(styles.heading, className)} data-size={size} data-tone={tone}>
      {children}
    </Tag>
  );
}
