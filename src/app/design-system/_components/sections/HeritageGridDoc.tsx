import { HeritageGrid } from '@/components/organisms';
import { heritageSites, toGridItem } from '@/content/sites';
import { DocSection, Specimen } from '../DocSection';

export function HeritageGridDoc() {
  return (
    <DocSection
      id="heritage-grid"
      level="Organism"
      title="Heritage Grid"
      summary="The directory of heritage sites: a Search Form above a responsive grid of Heritage Cards, with a live result count. Use it on the home page (searchable) and for related-site lists (without search)."
    >
      <Specimen caption="Live example. Type “zipline” or “Bolinao” to filter. One column on phones, two on tablets, three on desktops; a lone result takes the full width and its card switches to the side-by-side layout.">
        <HeritageGrid items={heritageSites.map(toGridItem)} label="Example heritage sites" searchable />
      </Specimen>
    </DocSection>
  );
}
