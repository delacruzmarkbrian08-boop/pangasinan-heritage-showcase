import manifest from '@/content/image-manifest.json';
import { cx } from '@/lib/cx';
import styles from './Image.module.css';

/** Names of the images produced by `npm run images` (files in assets/images, without extension). */
export type ImageName = keyof typeof manifest;

export type ImageProps = {
  name: ImageName;
  /** Describe what the image shows. Use an empty string only for purely decorative images. */
  alt: string;
  /**
   * How wide the image is displayed, so the browser downloads the smallest file that fits.
   * Example for a 1 / 2 / 3 column grid: "(min-width: 64em) 33vw, (min-width: 48em) 50vw, 100vw".
   */
  sizes?: string;
  /** Crop to a fixed shape. Without it, the image keeps its original proportions. */
  ratio?: '16/10' | '4/3' | '1/1';
  /** Round the corners (used for photos inside cards). */
  rounded?: boolean;
  /**
   * Set on the main image at the top of a page (the Largest Contentful Paint element).
   * It then loads immediately with high priority instead of lazily.
   */
  priority?: boolean;
  className?: string;
};

/** '' locally; '/<repository>' on GitHub Pages (see next.config.mjs). Next.js does not add it to plain <img> URLs. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const fileUrl = (name: string, width: number, ext: string) =>
  `${basePath}/images/${name}-${width}.${ext}`;

/**
 * Image atom: a responsive <picture> built from the pre-optimized files in public/images.
 *
 * - AVIF first, then WebP, then JPEG, so every browser gets the smallest format it supports.
 * - srcset + sizes, so a phone downloads the 480px or 800px file, never the 1600px one.
 * - width/height are always set, so the page does not jump when the image arrives (no layout shift).
 * - Lazy loading by default; a ~200-byte blurred preview shows while the file downloads.
 */
export function Image({
  name,
  alt,
  sizes = '100vw',
  ratio,
  rounded = false,
  priority = false,
  className,
}: ImageProps) {
  const asset = manifest[name];
  const srcSet = (ext: string) =>
    asset.widths.map((w) => `${fileUrl(name, w, ext)} ${w}w`).join(', ');
  const fallbackWidth = asset.widths.find((w) => w >= 800) ?? asset.widths[asset.widths.length - 1];

  return (
    <picture
      className={cx(styles.picture, className)}
      data-ratio={ratio}
      data-rounded={rounded || undefined}
    >
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      {/* A plain <img> on purpose: next/image needs a server to optimize images, and this
          site is a static export, so the files are optimized ahead of time instead. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.img}
        src={fileUrl(name, fallbackWidth, 'jpg')}
        srcSet={srcSet('jpg')}
        sizes={sizes}
        width={asset.width}
        height={asset.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        style={{ backgroundImage: `url(${asset.placeholder})` }}
      />
    </picture>
  );
}
