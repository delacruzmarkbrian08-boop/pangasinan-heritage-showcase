import {
  contrastChecks,
  palette,
  semantic,
  semanticHex,
  type PaletteName,
  type SemanticColorName,
} from '@/tokens/color';
import { contrastRatio } from '@/tokens/contrast';
import styles from './ColorTokens.module.css';

export type ColorTokensProps = {
  /**
   * palette  → the primitive colors
   * roles    → the semantic tokens components use
   * contrast → WCAG 2.1 AA checks for every color pair the UI uses
   */
  view?: 'palette' | 'roles' | 'contrast';
};

type Swatch = { key: string; cssVar: string; title: string; detail: string; note: string };

/**
 * Color Tokens atom: a live preview of the color tokens.
 *
 * Each chip is painted with the CSS custom property itself (not a copied hex value),
 * so the preview always matches what components render. This is a Server Component,
 * so contrast ratios are calculated at build time and no JavaScript reaches the browser.
 */
export function ColorTokens({ view = 'palette' }: ColorTokensProps) {
  if (view === 'contrast') return <ContrastList />;

  const swatches: Swatch[] =
    view === 'palette'
      ? (Object.keys(palette) as PaletteName[]).map((name) => ({
          key: name,
          cssVar: `--palette-${name}`,
          title: palette[name].label,
          detail: palette[name].value,
          note: palette[name].note,
        }))
      : (Object.keys(semantic) as SemanticColorName[]).map((name) => ({
          key: name,
          cssVar: `--color-${name}`,
          title: `--color-${name}`,
          detail: `${palette[semantic[name].ref].label}, ${semanticHex(name)}`,
          note: semantic[name].note,
        }));

  return (
    <ul className={styles.grid}>
      {swatches.map((swatch) => (
        <li key={swatch.key} className={styles.swatch}>
          <span
            className={styles.chip}
            style={{ backgroundColor: `var(${swatch.cssVar})` }}
            aria-hidden="true"
          />
          <span className={styles.name}>{swatch.title}</span>
          <span className={styles.detail}>{swatch.detail}</span>
          <span className={styles.note}>{swatch.note}</span>
        </li>
      ))}
    </ul>
  );
}

function ContrastList() {
  return (
    <ul className={styles.checks}>
      {contrastChecks.map(({ fg, bg, use, min }) => {
        const ratio = contrastRatio(semanticHex(fg), semanticHex(bg));
        const isText = min === 4.5;
        const result =
          ratio < min ? 'Fails' : !isText ? 'Passes AA' : ratio >= 7 ? 'Passes AAA' : 'Passes AA';

        return (
          <li key={`${fg}-${bg}`} className={styles.check}>
            <span
              className={isText ? styles.textSample : styles.ringSample}
              style={
                isText
                  ? { color: `var(--color-${fg})`, backgroundColor: `var(--color-${bg})` }
                  : { borderColor: `var(--color-${fg})`, backgroundColor: `var(--color-${bg})` }
              }
              aria-hidden="true"
            >
              {isText ? 'Aa' : null}
            </span>
            <span className={styles.checkText}>
              <span className={styles.name}>{use}</span>
              <span className={styles.detail}>
                --color-{fg} on --color-{bg}
              </span>
            </span>
            <span className={styles.checkResult}>
              <span className={styles.ratio}>{ratio.toFixed(2)}:1</span>
              <span className={styles.detail}>
                {result}, needs {min}:1
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
