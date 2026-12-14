import { Heading, Text } from '@/components/atoms';
import { fontSize, type FontSizeName } from '@/tokens';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

const headingSizes: FontSizeName[] = ['4xl', '3xl', '2xl', 'xl'];
const textSizes: FontSizeName[] = ['lg', 'md', 'sm', 'xs'];

const samples: Record<FontSizeName, string> = {
  '4xl': 'Salt, sea, and stone',
  '3xl': 'Hundred Islands',
  '2xl': 'Plan your visit',
  xl: 'Cape Bolinao Lighthouse',
  lg: 'Explore the islands, lighthouse and springs of Pangasinan.',
  md: 'Every color, size and space on this page is a design token, defined once and shared by every component.',
  sm: 'Alaminos City, Pangasinan',
  xs: 'Fine print and photo credits',
};

export function TypographyDoc() {
  return (
    <DocSection
      id="typography"
      level="Atom"
      title="Typography"
      summary="Heading and Text set every piece of copy on the site. Pick the heading level for meaning (the outline screen readers navigate) and the size for looks."
    >
      <Specimen caption="Heading: level sets the tag (h3 and h4 here, inside this h2 section), size sets the look.">
        <Heading level={3} size="2xl">
          Plan your visit
        </Heading>
        <Heading level={3}>Cape Bolinao Lighthouse</Heading>
        <Heading level={4}>Getting there</Heading>
      </Specimen>

      <Specimen caption="Text: lead, body, muted metadata and fine print.">
        <Text size="lg" measure>
          Explore the islands, lighthouse and springs of Pangasinan.
        </Text>
        <Text measure>
          Body text uses the phone&apos;s own system font, so it appears instantly and costs no
          download.
        </Text>
        <Text size="sm" tone="muted">
          Alaminos City, Pangasinan
        </Text>
        <Text size="xs" tone="muted">
          Illustration: placeholder artwork
        </Text>
      </Specimen>

      <Specimen caption="Inverse tone on a dark section." dark>
        <Heading level={3} tone="inverse">
          Balungao Hot Spring
        </Heading>
        <Text tone="inverse" measure>
          Light text keeps a 13.4:1 contrast ratio on the deep background.
        </Text>
      </Specimen>

      <Specimen caption="Type scale. Sizes from md up grow smoothly between a 360px phone and a 1280px desktop; sm and xs stay fixed.">
        <ul className={styles.typeList}>
          {[...headingSizes, ...textSizes].map((name) => (
            <li key={name} className={styles.typeRow}>
              <span className={styles.meta}>
                <span className={styles.metaName}>--font-size-{name}</span>
                <span>{fontSize[name].range}</span>
                <span>{fontSize[name].use}</span>
              </span>
              <span
                className={headingSizes.includes(name) ? styles.sampleHeading : styles.sampleText}
                style={{ fontSize: `var(--font-size-${name})` }}
              >
                {samples[name]}
              </span>
            </li>
          ))}
        </ul>
      </Specimen>
    </DocSection>
  );
}
