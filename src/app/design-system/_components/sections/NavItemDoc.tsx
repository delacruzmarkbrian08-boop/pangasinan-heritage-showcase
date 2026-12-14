import { NavItem } from '@/components/molecules';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

export function NavItemDoc() {
  return (
    <DocSection
      id="nav-item"
      level="Molecule"
      title="Navigation Item"
      summary="One destination in the site navigation, used inside the Header Navigation. It shows which page the visitor is on with a dark pill, a sun dot and aria-current, so the state never relies on color alone."
    >
      <Specimen caption="Current page, plain item and item with an icon. Below 48em each item is a full-width 48px row for the mobile menu; from 48em it becomes a compact pill.">
        <nav aria-label="Example navigation" className={styles.navDemo}>
          <ul className={styles.navDemoList}>
            <li>
              <NavItem href="/" label="Heritage sites" current />
            </li>
            <li>
              <NavItem href="/about/" label="About" />
            </li>
            <li>
              <NavItem href="/design-system/" label="Design system" icon="compass" />
            </li>
          </ul>
        </nav>
      </Specimen>
    </DocSection>
  );
}
