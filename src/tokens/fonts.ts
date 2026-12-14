import localFont from 'next/font/local';

/**
 * Display typeface: Archivo by Omnibus-Type (SIL Open Font License 1.1).
 *
 * The file is a static Expanded ExtraBold instance cut from the variable font
 * and subset to Latin characters, so headings cost one ≈11 KB download
 * instead of the 90 KB variable font. next/font self-hosts and preloads it,
 * and builds a size-matched Arial fallback so text does not jump when it loads.
 */
export const displayFont = localFont({
  src: '../fonts/archivo-expanded-extrabold-latin.woff2',
  weight: '800',
  style: 'normal',
  display: 'swap',
  variable: '--font-display',
  // No `fallback` list here: the CSS minifier rewrites the word "Black" in
  // "Arial Black" as the color #000, which breaks the whole font stack.
  // Fallback fonts are listed in the font-family token instead (typography.ts).
});
