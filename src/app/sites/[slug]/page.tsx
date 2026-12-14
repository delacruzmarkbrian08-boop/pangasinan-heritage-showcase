import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button, Heading, Icon, Image, Text } from '@/components/atoms';
import { HeritageGrid } from '@/components/organisms';
import { directionsUrl, getSite, heritageSites, toGridItem } from '@/content/sites';
import styles from './page.module.css';

type SitePageProps = { params: { slug: string } };

// One static page per site is generated at build time; the host answers any other slug with the
// 404 page. (No `dynamicParams = false`: with `output: 'export'`, the Next.js 14 dev server treats
// it as a missing generateStaticParams() and answers every site page with an error.)
export function generateStaticParams() {
  return heritageSites.map((site) => ({ slug: site.slug }));
}

export function generateMetadata({ params }: SitePageProps): Metadata {
  const site = getSite(params.slug);
  return site ? { title: site.name, description: site.summary } : {};
}

/** Site page (template): story, practical visit information and links to the other sites. */
export default function SitePage({ params }: SitePageProps) {
  const site = getSite(params.slug);
  if (!site) notFound();

  const otherSites = heritageSites.filter((other) => other.slug !== site.slug);

  return (
    <main id="main" className={`container ${styles.main}`}>
      <Button href="/" variant="ghost" iconStart="arrow-left" className={styles.back}>
        All heritage sites
      </Button>

      <header className={styles.header}>
        <Heading level={1}>{site.name}</Heading>
        <p className={styles.category}>
          <Icon name={site.icon} size="sm" />
          {site.category}
        </p>
        <Text as="p" tone="muted" className={styles.town}>
          <Icon name="map-pin" size="sm" />
          {site.town}, Pangasinan
        </Text>
      </header>

      <Image
        name={site.image.name}
        alt={site.image.alt}
        ratio="16/10"
        rounded
        priority
        sizes="(min-width: 72rem) 72rem, 92vw"
      />

      <div className={styles.columns}>
        <article className={styles.story}>
          <Text size="lg" measure>
            {site.intro}
          </Text>
          {site.story.map((paragraph) => (
            <Text key={paragraph.slice(0, 32)} measure>
              {paragraph}
            </Text>
          ))}

          <Heading level={2} size="xl">
            Things to do
          </Heading>
          <ul className={styles.highlights}>
            {site.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>

        <aside className={styles.visit} aria-labelledby="visit-title">
          <Heading level={2} size="xl" id="visit-title">
            Plan your visit
          </Heading>

          <dl className={styles.facts}>
            {site.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <dl className={styles.tips}>
            <div>
              <dt>
                <Icon name="compass" size="sm" /> Getting there
              </dt>
              <dd>{site.visit.gettingThere}</dd>
            </div>
            <div>
              <dt>
                <Icon name="calendar" size="sm" /> When to go
              </dt>
              <dd>{site.visit.bestTime}</dd>
            </div>
            <div>
              <dt>
                <Icon name="clock" size="sm" /> Good to know
              </dt>
              <dd>{site.visit.goodToKnow}</dd>
            </div>
          </dl>

          <Button href={directionsUrl(site)} iconStart="map-pin" iconEnd="external" fullWidth>
            Get directions
          </Button>
        </aside>
      </div>

      <section className={styles.sources} aria-labelledby="sources-title">
        <Heading level={2} size="lg" id="sources-title">
          Sources
        </Heading>
        <ul>
          {site.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.more} aria-labelledby="more-title">
        <Heading level={2} id="more-title">
          More heritage sites
        </Heading>
        <HeritageGrid items={otherSites.map(toGridItem)} label="More heritage sites" />
      </section>
    </main>
  );
}
