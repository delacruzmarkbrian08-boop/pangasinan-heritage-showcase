import Link from 'next/link';
import { Text } from '@/components/atoms';
import { mainNavigation } from '@/content/navigation';
import styles from './SiteFooter.module.css';

/** Site footer (page template level, not part of the component library). */
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.about}>
          <p className={styles.name}>Pangasinan Heritage Showcase</p>
          <Text size="sm" tone="inverse" measure>
            A student project by Mark Brian Delacruz for Activity 1.1, College of Information and
            Technology Education, Urdaneta City University. It is not an official website of the
            Provincial Government of Pangasinan.
          </Text>
        </div>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            {mainNavigation.map((link) => (
              <li key={link.href}>
                <Link href={link.href} prefetch={false}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Text size="xs" tone="inverse" className={styles.credits}>
          Photos: Wikimedia Commons, CC BY-SA 4.0, see the About page. Display font: Archivo by
          Omnibus-Type, SIL Open Font License 1.1.
        </Text>
      </div>
    </footer>
  );
}
