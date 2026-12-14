import { cx } from '@/lib/cx';
import { icons, type IconName } from './icons';
import styles from './Icon.module.css';

export type IconProps = {
  name: IconName;
  /** Size relative to the surrounding text: sm = 1em, md = 1.25em, lg = 1.5em. */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Text alternative, only for icons that carry meaning on their own.
   * Leave it out when the icon sits next to a visible label (decorative).
   */
  label?: string;
  className?: string;
};

/**
 * Icon atom: inline SVG, so there is no icon font or extra request.
 * It draws with `currentColor` and sizes in `em`, so it automatically matches
 * the color and size of the text around it, including when the page is zoomed.
 */
export function Icon({ name, size = 'md', label, className }: IconProps) {
  const a11yProps = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };

  return (
    <svg
      className={cx(styles.icon, className)}
      data-size={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11yProps}
    >
      {icons[name]}
    </svg>
  );
}
