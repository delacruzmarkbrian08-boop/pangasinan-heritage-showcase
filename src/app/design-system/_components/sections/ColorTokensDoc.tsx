import { ColorTokens, Heading, Text } from '@/components/atoms';
import { DocSection } from '../DocSection';
import styles from '../docs.module.css';

export function ColorTokensDoc() {
  return (
    <DocSection
      id="color-tokens"
      level="Atom"
      title="Color Tokens"
      summary="Named colors for every surface, text and state. Components use roles such as --color-primary instead of hex values, so changing the palette is a one-file edit in src/tokens/color.ts."
    >
      <Heading level={3} className={styles.subheading}>
        Palette
      </Heading>
      <Text tone="muted" measure>
        Primitive colors named after the coast. Components never use these directly.
      </Text>
      <ColorTokens view="palette" />

      <Heading level={3} className={styles.subheading}>
        Roles
      </Heading>
      <Text tone="muted" measure>
        The semantic tokens components use. Point a role at a new color and every component
        follows.
      </Text>
      <ColorTokens view="roles" />

      <Heading level={3} className={styles.subheading}>
        Contrast checks
      </Heading>
      <Text tone="muted" measure>
        Every color pair the interface uses, measured against WCAG 2.1 AA when the site is built.
      </Text>
      <ColorTokens view="contrast" />
    </DocSection>
  );
}
