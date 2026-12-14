import { SearchForm } from '@/components/molecules';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

export function SearchFormDoc() {
  return (
    <DocSection
      id="search-form"
      level="Molecule"
      title="Search Form"
      summary="Used wherever visitors look for a site by name, town or activity, such as above the Heritage Grid. It pairs a labelled search field with the Search button; results can update as the visitor types."
    >
      <Specimen caption="Default: visible label, search icon, placeholder and a hint linked to the field with aria-describedby.">
        <div className={styles.formDemo}>
          <SearchForm
            label="Search for a heritage site"
            placeholder="Island, lighthouse…"
            hint="Search by name, town or activity, for example “zipline” or “Bolinao”."
          />
        </div>
      </Specimen>

      <Specimen caption="In a container narrower than 22rem, the button moves under the field and fills the width.">
        <div className={styles.narrow}>
          <SearchForm label="Find a site" placeholder="Island, lighthouse…" />
        </div>
      </Specimen>

      <Specimen caption="Compact: the label is hidden on screen but still read by screen readers.">
        <div className={styles.formDemo}>
          <SearchForm label="Search the showcase" hideLabel placeholder="Search the showcase" />
        </div>
      </Specimen>
    </DocSection>
  );
}
