import { HeaderNav } from '@/components/organisms';
import { mainNavigation, siteName } from '@/content/navigation';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

export function HeaderNavDoc() {
  return (
    <DocSection
      id="header-nav"
      level="Organism"
      title="Header Navigation"
      summary="The site header on every page: the logo links home, and the Navigation Items lead to each section, with the current one marked. Place it once, at the top of the page template."
    >
      <Specimen caption="Live example. Below 48em the links fold behind the Menu button (try it at phone width); from 48em they sit in the bar. The current section is marked from the URL.">
        <div className={styles.headerDemo}>
          <HeaderNav siteName={siteName} links={mainNavigation} navLabel="Example" />
        </div>
      </Specimen>
    </DocSection>
  );
}
