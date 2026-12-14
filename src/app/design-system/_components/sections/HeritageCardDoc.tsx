import { HeritageCard } from '@/components/molecules';
import { heritageSites, siteHref } from '@/content/sites';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

const [hundredIslands, lighthouse] = heritageSites;

export function HeritageCardDoc() {
  return (
    <DocSection
      id="heritage-card"
      level="Molecule"
      title="Heritage Card"
      summary="Used only to preview a heritage site and link to its page, inside the Heritage Grid or a related-sites list. It combines the Image, Heading, Text and Icon atoms; the whole card is clickable through one link."
    >
      <Specimen caption="In a narrow slot (a grid column or a phone screen) the card stacks: image, category, title, town, summary.">
        <div className={styles.narrowCard}>
          <HeritageCard
            title={hundredIslands.name}
            href={siteHref(hundredIslands)}
            town={hundredIslands.town}
            category={hundredIslands.category}
            icon={hundredIslands.icon}
            summary={hundredIslands.summary}
            image={hundredIslands.image}
          />
        </div>
      </Specimen>

      <Specimen caption="Given 40rem or more, the same card switches to an image-beside-text layout with a larger title. This is a container query, so it reacts to the card's slot, not the screen.">
        <div className={styles.wideCard}>
          <HeritageCard
            title={lighthouse.name}
            href={siteHref(lighthouse)}
            town={lighthouse.town}
            category={lighthouse.category}
            icon={lighthouse.icon}
            summary={lighthouse.summary}
            image={lighthouse.image}
            imageSizes="(min-width: 64em) 30rem, 92vw"
          />
        </div>
      </Specimen>
    </DocSection>
  );
}
