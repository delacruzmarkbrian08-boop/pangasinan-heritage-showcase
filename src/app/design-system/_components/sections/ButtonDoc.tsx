import { Button } from '@/components/atoms';
import { DocSection, Specimen } from '../DocSection';
import styles from '../docs.module.css';

const directionsUrl =
  'https://www.google.com/maps/search/?api=1&query=Hundred+Islands+National+Park+Alaminos+Pangasinan';

export function ButtonDoc() {
  return (
    <DocSection
      id="button"
      level="Atom"
      title="Button"
      summary="Use for actions and for the main call to action in a section. Inside a sentence, use a normal text link instead. One primary button per section keeps the next step obvious."
    >
      <Specimen caption="Variants: primary for the main action, secondary for alternatives, ghost for low emphasis." row>
        <Button>Explore the sites</Button>
        <Button variant="secondary">Plan your visit</Button>
        <Button variant="ghost">Show all</Button>
      </Specimen>

      <Specimen caption="Sizes: md is 44px tall and lg is 52px tall, both at least the 44px touch target." row>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </Specimen>

      <Specimen caption="As links. Internal paths use Next.js Link; external links open in a new tab and announce it to screen readers." row>
        <Button href="/" variant="ghost" iconStart="arrow-left">
          Back to home
        </Button>
        <Button href={directionsUrl} variant="secondary" iconStart="compass" iconEnd="external">
          Get directions
        </Button>
      </Specimen>

      <Specimen caption="Icon only: the label is hidden on screen but still read by screen readers." row>
        <Button variant="secondary" iconStart="menu" hideLabel>
          Open menu
        </Button>
        <Button iconStart="search" hideLabel>
          Search
        </Button>
        <Button variant="ghost" iconStart="close" hideLabel>
          Close
        </Button>
      </Specimen>

      <Specimen caption="Disabled." row>
        <Button disabled>Explore the sites</Button>
        <Button variant="secondary" disabled>
          Plan your visit
        </Button>
      </Specimen>

      <Specimen caption="Full width, for stacked actions in a phone-sized column.">
        <div className={`${styles.narrow} ${styles.stack}`}>
          <Button fullWidth>Explore the sites</Button>
          <Button variant="secondary" fullWidth>
            Plan your visit
          </Button>
        </div>
      </Specimen>
    </DocSection>
  );
}
