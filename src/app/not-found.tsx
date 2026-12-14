import { Button, Heading, Text } from '@/components/atoms';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main id="main" className={`container ${styles.main}`}>
      <Heading level={1}>This page does not exist</Heading>
      <Text size="lg" tone="muted" measure>
        The link may be old or mistyped. Every heritage site is listed on the home page.
      </Text>
      <Button href="/" iconStart="arrow-left">
        Back to heritage sites
      </Button>
    </main>
  );
}
