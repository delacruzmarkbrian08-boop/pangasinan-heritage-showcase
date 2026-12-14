/**
 * Image pipeline: turns every file in assets/images into responsive, modern formats.
 *
 *   assets/images/hundred-islands.jpg
 *     → public/images/hundred-islands-480.avif, -480.webp, -480.jpg … up to -1600
 *     → an entry in src/content/image-manifest.json (size + tiny blurred preview)
 *
 * Run it after adding or replacing an image:   npm run images
 * Photos (.jpg, .png, .webp) and artwork (.svg) are both supported.
 * To swap a placeholder for a real photo, save the photo with the same name
 * (e.g. assets/images/balungao-hot-spring.jpg), delete the .svg and run the script.
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = 'assets/images';
const OUTPUT_DIR = 'public/images';
const MANIFEST_FILE = 'src/content/image-manifest.json';

// 480 = phones at 1x, 800 = phones at 2x and tablets, 1200 / 1600 = desktops and retina screens.
const WIDTHS = [480, 800, 1200, 1600];

// AVIF is smallest, WebP is the widely supported fallback, JPEG works everywhere.
// Photos get lighter AVIF settings (quality 40, 4:2:0 colour): about 40% smaller with no visible
// loss at screen size. Flat artwork (.svg) keeps full colour detail so its sharp edges stay clean.
const formatsFor = (file) => [
  {
    ext: 'avif',
    format: 'avif',
    options: /\.svg$/i.test(file)
      ? { quality: 50, effort: 6 }
      : { quality: 40, effort: 6, chromaSubsampling: '4:2:0' },
  },
  { ext: 'webp', format: 'webp', options: { quality: 72 } },
  { ext: 'jpg', format: 'jpeg', options: { quality: 78, mozjpeg: true } },
];

const sources = (await readdir(SOURCE_DIR))
  .filter((file) => /\.(jpe?g|png|webp|avif|svg)$/i.test(file))
  .sort();

await mkdir(OUTPUT_DIR, { recursive: true });

const manifest = {};

for (const file of sources) {
  const name = path.parse(file).name;
  const input = path.join(SOURCE_DIR, file);
  const { width, height } = await sharp(input).metadata();

  // Never upscale: only produce widths the original can fill.
  const widths = WIDTHS.filter((w) => w <= width);
  if (widths.length === 0) widths.push(width);

  const formats = formatsFor(file);
  for (const w of widths) {
    for (const { ext, format, options } of formats) {
      await sharp(input)
        .resize({ width: w })
        .toFormat(format, options)
        .toFile(path.join(OUTPUT_DIR, `${name}-${w}.${ext}`));
    }
  }

  // A ~200-byte blurred preview, inlined in the HTML, shown while the real file downloads.
  const preview = await sharp(input).resize({ width: 24 }).blur(1.2).webp({ quality: 45 }).toBuffer();

  manifest[name] = {
    width,
    height,
    widths,
    placeholder: `data:image/webp;base64,${preview.toString('base64')}`,
  };
  console.log(`✓ ${name}: ${widths.length} widths × ${formats.length} formats`);
}

await writeFile(MANIFEST_FILE, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Wrote ${MANIFEST_FILE} (${sources.length} images)`);
