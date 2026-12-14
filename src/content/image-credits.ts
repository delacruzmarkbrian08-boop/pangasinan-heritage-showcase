/**
 * Credits for the photos in assets/images. All three come from Wikimedia Commons under
 * CC BY-SA 4.0. Each was cropped to 16:10 and resized to 1600 × 1000 for this site; the
 * changed versions are shared under the same license. Listed on the About page.
 */
import type { ImageName } from '@/components/atoms/Image';

export type ImageCredit = {
  image: ImageName;
  /** Where the photo appears on the site. */
  usedFor: string;
  /** Title of the original file on Wikimedia Commons. */
  title: string;
  author: string;
  sourceUrl: string;
  license: 'CC BY-SA 4.0';
  licenseUrl: string;
};

const ccBySa4 = {
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
} as const;

export const imageCredits: ImageCredit[] = [
  {
    image: 'pangasinan-panorama',
    usedFor: 'Home page',
    title: 'HUNDRED ISLANDS IN ALAMINOS CITY',
    author: 'Manuel C. Zacarias',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:HUNDRED_ISLANDS_IN_ALAMINOS_CITY.jpg',
    ...ccBySa4,
  },
  {
    image: 'hundred-islands',
    usedFor: 'Hundred Islands National Park',
    title: 'Hundred Islands National Park Pilgrimage island, Braganza Island and others',
    author: 'Cid Jacobo',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Hundred_Islands_National_Park_Pilgrimage_island,_Braganza_Island_and_others.jpg',
    ...ccBySa4,
  },
  {
    image: 'cape-bolinao-lighthouse',
    usedFor: 'Cape Bolinao Lighthouse',
    title: 'Cape Bolinao Lighthouse',
    author: 'Emman A. Foronda',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cape_Bolinao_Lighthouse.jpg',
    ...ccBySa4,
  },
];
