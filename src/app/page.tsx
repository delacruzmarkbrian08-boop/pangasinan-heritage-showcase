import { Button, Heading, Image, Text } from '@/components/atoms';
import { HeritageGrid } from '@/components/organisms';
import { heritageSites, toGridItem } from '@/content/sites';
import styles from './page.module.css';

/** Home page: introduction plus the searchable directory of heritage sites. */
export default function HomePage() {
  return (
    <main id="main">
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <Heading level={1} size="3xl" id="hero-title">
              A hundred islands, a lighthouse and a hot spring
            </Heading>
            <Text size="lg" tone="muted" measure>
              Pangasinan takes its name from the salt beds along its coast. Start with three of its
              best-known places: the islands of Alaminos, the lighthouse on Cape Bolinao and the hot
              spring on Mount Balungao.
            </Text>
            <Button href="#sites" size="lg">
              Explore the sites
            </Button>
          </div>
          <Image
            name="pangasinan-panorama"
            alt="Forested islands around a calm turquoise channel with an outrigger boat, at the Hundred Islands in Alaminos"
            rounded
            priority
            sizes="(min-width: 64em) 36rem, 92vw"
            className={styles.heroImage}
          />
        </div>
      </section>

      <section id="sites" className={`container ${styles.sites}`} aria-labelledby="sites-title">
        <div className={styles.sectionIntro}>
          <Heading level={2} id="sites-title">
            Heritage sites
          </Heading>
          <Text tone="muted" measure>
            Search by name, town or activity, then open a site for its story and tips for your visit.
          </Text>
        </div>
        <HeritageGrid items={heritageSites.map(toGridItem)} label="Heritage sites" searchable />
      </section>
    </main>
  );
}
