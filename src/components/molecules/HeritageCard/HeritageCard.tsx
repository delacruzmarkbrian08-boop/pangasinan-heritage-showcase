import Link from 'next/link';
import { Heading, Icon, Image, Text, type IconName, type ImageName } from '@/components/atoms';
import styles from './HeritageCard.module.css';

export type HeritageCardProps = {
  title: string;
  /** Page the card links to. */
  href: string;
  town: string;
  /** Short label such as "Lighthouse", shown with `icon`. */
  category: string;
  icon: IconName;
  summary: string;
  image: { name: ImageName; alt: string };
  /** Heading level that fits the page outline. Cards usually sit under an h2, so the default is 3. */
  headingLevel?: 2 | 3;
  /** `sizes` hint for the image. The default matches a 1, 2 or 3 column grid. */
  imageSizes?: string;
  /** Load the image immediately; use only for a card at the very top of a page. */
  priority?: boolean;
};

/**
 * Heritage Card molecule: Image + Typography + Icon atoms, linked to a site page.
 *
 * - The whole card is clickable, but there is only one link (the title), so screen
 *   reader users hear the site name once instead of a link per element.
 * - The layout responds to the card's own width with a container query, not the
 *   screen width: stacked in a narrow grid column, side by side when given room.
 */
export function HeritageCard({
  title,
  href,
  town,
  category,
  icon,
  summary,
  image,
  headingLevel = 3,
  imageSizes = '(min-width: 64em) 36rem, (min-width: 40em) 50vw, 92vw',
  priority = false,
}: HeritageCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.layout}>
        <Image
          name={image.name}
          alt={image.alt}
          ratio="16/10"
          rounded
          sizes={imageSizes}
          priority={priority}
        />
        <div className={styles.body}>
          <Heading level={headingLevel} size="xl" className={styles.title}>
            {/* Prefetching is off so a grid of cards does not download pages nobody opened. */}
            <Link href={href} prefetch={false} className={styles.link}>
              {title}
            </Link>
          </Heading>
          {/* Shown above the title with CSS `order`, but read after it. */}
          <p className={styles.category}>
            <Icon name={icon} size="sm" />
            {category}
          </p>
          <Text as="p" size="sm" tone="muted" className={styles.town}>
            <Icon name="map-pin" size="sm" />
            {town}, Pangasinan
          </Text>
          <Text measure>{summary}</Text>
        </div>
      </div>
    </article>
  );
}
