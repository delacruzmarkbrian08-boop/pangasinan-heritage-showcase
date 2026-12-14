import { Heading, Text } from '@/components/atoms';
import { breakpoints, space } from '@/tokens';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

export function LayoutDoc() {
  return (
    <DocSection
      id="layout"
      level="Foundation"
      title="Spacing and layout"
      summary="The spacing scale, page gutters and breakpoints every component and layout is built on."
    >
      <Specimen caption="Spacing scale on a 4px grid. Gutter and section spacing are fluid.">
        <ul className={styles.spaceList}>
          {Object.keys(space).map((name) => (
            <li key={name} className={styles.spaceRow}>
              <span className={styles.metaName}>--space-{name}</span>
              <span
                className={styles.spaceBar}
                style={{ inlineSize: `var(--space-${name})` }}
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </Specimen>

      <Heading level={3} className={styles.subheading}>
        Breakpoints
      </Heading>
      <Text tone="muted" measure>
        Styles are written mobile-first: the base styles target phones, and min-width media queries
        add columns as the screen grows. Components that live in many places use container queries
        instead, so they respond to the space they are given rather than the screen.
      </Text>
      <ul className={styles.breakpoints}>
        {Object.entries(breakpoints).map(([name, bp]) => (
          <li key={name} className={styles.breakpoint}>
            <span className={styles.breakpointValue}>{bp.value}</span>
            <span>
              {bp.px}px and wider, {bp.use.toLowerCase()}
            </span>
          </li>
        ))}
      </ul>
    </DocSection>
  );
}
