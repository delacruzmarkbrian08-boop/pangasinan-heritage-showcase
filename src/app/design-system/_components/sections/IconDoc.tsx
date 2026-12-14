import { Icon, icons, Text, type IconName } from '@/components/atoms';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

export function IconDoc() {
  const names = Object.keys(icons) as IconName[];

  return (
    <DocSection
      id="icon"
      level="Atom"
      title="Icon"
      summary="Small pictograms that support a visible label (decorative) or stand in for one (labelled). They are drawn inline as SVG, so they add no requests and take the color of the text around them."
    >
      <Specimen caption={`All ${names.length} icons, drawn on a 24px grid with 2px strokes.`}>
        <ul className={styles.iconGrid}>
          {names.map((name) => (
            <li key={name} className={styles.iconCell}>
              <Icon name={name} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </Specimen>

      <Specimen caption="Sizes follow the text: sm is 1em, md is 1.25em, lg is 1.5em." row>
        <span className={styles.inlineDemo}>
          <Icon name="map-pin" size="sm" /> Small
        </span>
        <span className={styles.inlineDemo}>
          <Icon name="map-pin" size="md" /> Medium
        </span>
        <span className={styles.inlineDemo}>
          <Icon name="map-pin" size="lg" /> Large
        </span>
      </Specimen>

      <Specimen caption="Decorative next to a label (hidden from screen readers) and labelled on its own (read as “Opening hours”)." row>
        <Text as="span" className={styles.inlineDemo}>
          <Icon name="map-pin" /> Alaminos City
        </Text>
        <Icon name="clock" size="lg" label="Opening hours" />
      </Specimen>
    </DocSection>
  );
}
