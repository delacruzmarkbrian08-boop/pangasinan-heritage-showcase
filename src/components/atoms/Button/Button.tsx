import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '@/lib/cx';
import { Icon, type IconName } from '../Icon';
import styles from './Button.module.css';

type CommonProps = {
  /** primary = the main action on a screen, secondary = alternatives, ghost = low emphasis. */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Both sizes keep at least a 44×44px touch target. */
  size?: 'md' | 'lg';
  iconStart?: IconName;
  iconEnd?: IconName;
  /** Hides the text on screen but keeps it for screen readers. Use for icon-only buttons. */
  hideLabel?: boolean;
  /** Stretch to the width of the parent, e.g. stacked actions on a phone. */
  fullWidth?: boolean;
  /** The label. Always required, even when hidden, because it is the accessible name. */
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
    /**
     * Download the linked page in the background so it opens instantly.
     * Off by default to save mobile data; turn it on only for a link most visitors will follow.
     */
    prefetch?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const isLink = (props: ButtonProps): props is ButtonAsLink => typeof props.href === 'string';

/** Separates the visual props shared by every variant from the native element props. */
function splitProps<P extends CommonProps>(props: P) {
  const {
    variant = 'primary',
    size = 'md',
    iconStart,
    iconEnd,
    hideLabel = false,
    fullWidth = false,
    children,
    className,
    ...native
  } = props;

  const styleProps = {
    className: cx(styles.button, className),
    'data-variant': variant,
    'data-size': size,
    'data-full-width': fullWidth || undefined,
    'data-icon-only': hideLabel || undefined,
  };

  const content = (
    <>
      {iconStart && <Icon name={iconStart} />}
      <span className={hideLabel ? 'visually-hidden' : undefined}>{children}</span>
      {iconEnd && <Icon name={iconEnd} />}
    </>
  );

  return { styleProps, content, native };
}

/**
 * Button atom. Renders the right element for the job:
 *   no href          → <button type="button">
 *   href="/..."      → Next.js <Link> (client-side navigation)
 *   href="#sites"    → plain <a> (same-page anchor, also mailto: and tel:)
 *   href="https://…" → <a> that opens in a new tab and says so to screen readers
 */
export function Button(props: ButtonProps) {
  if (isLink(props)) {
    const { styleProps, content, native } = splitProps(props);
    const { href, prefetch = false, ...anchorProps } = native;

    if (href.startsWith('/')) {
      return (
        <Link href={href} prefetch={prefetch} {...styleProps} {...anchorProps}>
          {content}
        </Link>
      );
    }

    // Same-page anchors (#sites), mailto: and tel: links stay in the same tab.
    if (!/^https?:\/\//.test(href)) {
      return (
        <a href={href} {...styleProps} {...anchorProps}>
          {content}
        </a>
      );
    }

    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...styleProps} {...anchorProps}>
        {content}
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    );
  }

  const { styleProps, content, native } = splitProps(props);
  const { type = 'button', ...buttonProps } = native;

  return (
    <button type={type} {...styleProps} {...buttonProps}>
      {content}
    </button>
  );
}
