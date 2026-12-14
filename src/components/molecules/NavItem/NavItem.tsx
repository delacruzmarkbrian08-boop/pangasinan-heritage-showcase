import Link from 'next/link';
import { Icon, type IconName } from '@/components/atoms';
import styles from './NavItem.module.css';

export type NavItemProps = {
  href: string;
  label: string;
  icon?: IconName;
  /** True for the page the visitor is on: sets aria-current="page" and the "you are here" style. */
  current?: boolean;
  /** Runs after the link is clicked, for example to close the mobile menu. */
  onNavigate?: () => void;
};

/**
 * Navigation Item molecule: a link with an optional Icon atom and a current-page state.
 * The current page gets a dark pill and a sun dot, plus aria-current for screen readers,
 * so the state never depends on color alone.
 */
export function NavItem({ href, label, icon, current = false, onNavigate }: NavItemProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={styles.link}
      aria-current={current ? 'page' : undefined}
      onClick={onNavigate}
    >
      {icon && <Icon name={icon} />}
      <span>{label}</span>
    </Link>
  );
}
