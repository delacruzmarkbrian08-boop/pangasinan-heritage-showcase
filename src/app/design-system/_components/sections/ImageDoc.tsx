import { Image } from '@/components/atoms';
import { heritageSites } from '@/content/sites';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

/** The site images with the same alt text the site pages use. */
const examples = heritageSites.map((site) => site.image);

const gridSizes = '(min-width: 64em) 22rem, (min-width: 40em) 45vw, 92vw';

export function ImageDoc() {
  return (
    <DocSection
      id="image"
      level="Atom"
      title="Image"
      summary="Every content image on the site. It serves AVIF, WebP or JPEG at the width the screen needs, reserves its space so the page never jumps, and loads lazily unless it is the main image at the top of a page."
    >
      <Specimen caption="The three site images, cropped to 16:10 with rounded corners as they appear in cards.">
        <div className={styles.imageGrid}>
          {examples.map(({ name, alt }) => (
            <figure key={name} className={styles.imageFigure}>
              <Image name={name} alt={alt} ratio="16/10" rounded sizes={gridSizes} />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </Specimen>

      <Specimen caption="Crop ratios: 16:10, 4:3 and 1:1 from the same source file.">
        <div className={styles.imageGrid}>
          {(['16/10', '4/3', '1/1'] as const).map((ratio) => (
            <figure key={ratio} className={styles.imageFigure}>
              <Image name="hundred-islands" alt="" ratio={ratio} rounded sizes={gridSizes} />
              <figcaption>{ratio.replace('/', ':')}</figcaption>
            </figure>
          ))}
        </div>
      </Specimen>
    </DocSection>
  );
}
