import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';
import styles from './Typography.module.css';

export type TextProps = {
  /** HTML element to render. Use `p` for paragraphs and `span` inside other text. */
  as?: 'p' | 'span' | 'div' | 'small';
  size?: 'lg' | 'md' | 'sm' | 'xs';
  /** `muted` for secondary text, `inverse` for text on dark sections. */
  tone?: 'default' | 'muted' | 'inverse';
  weight?: 'regular' | 'semibold';
  /** Caps the line length at about 65 characters, the comfortable reading width. */
  measure?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Text atom for body copy, lead paragraphs, metadata and fine print. */
export function Text({
  as: Tag = 'p',
  size = 'md',
  tone = 'default',
  weight = 'regular',
  measure = false,
  id,
  className,
  children,
}: TextProps) {
  return (
    <Tag
      id={id}
      className={cx(styles.text, className)}
      data-size={size}
      data-tone={tone}
      data-weight={weight}
      data-measure={measure || undefined}
    >
      {children}
    </Tag>
  );
}
