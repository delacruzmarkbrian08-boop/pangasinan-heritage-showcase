/**
 * Heritage site content, kept separate from the components that display it.
 * To add a site: add an entry below and an image in assets/images (then run `npm run images`).
 * Facts were checked against the sources listed in each entry (October 2026).
 */
import type { IconName } from '@/components/atoms/Icon';
import type { ImageName } from '@/components/atoms/Image';
import type { HeritageGridItem } from '@/components/organisms/HeritageGrid';

export type HeritageSite = {
  slug: string;
  name: string;
  town: string;
  category: string;
  icon: IconName;
  /** One-sentence teaser shown on cards. */
  summary: string;
  /** Lead paragraph on the site page. */
  intro: string;
  story: string[];
  highlights: string[];
  facts: Array<{ label: string; value: string }>;
  visit: { gettingThere: string; bestTime: string; goodToKnow: string };
  image: { name: ImageName; alt: string };
  /** Search text for the Google Maps directions link. */
  mapQuery: string;
  /** Extra words people might search for. */
  keywords: string[];
  sources: Array<{ label: string; url: string }>;
};

export const heritageSites: HeritageSite[] = [
  {
    slug: 'hundred-islands',
    name: 'Hundred Islands National Park',
    town: 'Alaminos City',
    category: 'Island park',
    icon: 'island',
    summary:
      'Up to 124 limestone islands scattered across the Lingayen Gulf, protected as a national park since 1940.',
    intro:
      'Off the coast of Alaminos, islands rise from the Lingayen Gulf like stone mushrooms, their bases worn narrow by the waves. There are 123 at high tide and 124 when the tide goes out.',
    story: [
      'The islands are limestone: ancient coral formations left above water as the sea level dropped. Waves have since eroded their bases, giving many of them their mushroom shape.',
      'President Manuel L. Quezon declared the area the Hundred Islands National Park through Proclamation No. 667 on January 18, 1940. The park covers 1,844 hectares and is managed by the city government of Alaminos.',
    ],
    highlights: [
      'Island-hop to Quezon Island, the most developed, with a pavilion and picnic areas',
      'Ride the island-to-island zipline at Governor’s Island',
      'Swim in the shallow water around Children’s Island',
      'Explore Imelda Cave on Marcos Island',
      'Snorkel, kayak or try helmet diving',
    ],
    facts: [
      { label: 'Islands', value: '123 at high tide, 124 at low tide' },
      { label: 'Protected since', value: '1940' },
      { label: 'Area', value: '1,844 hectares' },
    ],
    visit: {
      gettingThere:
        'Boats leave from Lucap Wharf in Barangay Lucap, Alaminos City. Register at the tourism information center beside the wharf before you board.',
      bestTime:
        'The dry months, roughly November to May, bring the calmest water. Boat trips can be suspended in rough weather.',
      goodToKnow:
        'Fees and boat rates change; confirm them with the Alaminos City tourism office before your trip.',
    },
    image: {
      name: 'hundred-islands',
      alt: 'Forested limestone islets in turquoise water, with a statue on Pilgrimage Island',
    },
    mapQuery: 'Lucap Wharf, Alaminos, Pangasinan',
    keywords: [
      'islands',
      'island hopping',
      'snorkeling',
      'kayaking',
      'zipline',
      'swimming',
      'beach',
      'cave',
      'nature',
      'Lingayen Gulf',
      'national park',
    ],
    sources: [
      {
        label: 'City Government of Alaminos: Hundred Islands National Park',
        url: 'https://alaminoscity.gov.ph/I-Choose-Hundred-Islands/hundred-islands-national-park.html',
      },
      {
        label: 'Wikipedia: Hundred Islands National Park',
        url: 'https://en.wikipedia.org/wiki/Hundred_Islands_National_Park',
      },
      {
        label: 'Lakwatsero: Hundred Islands travel guide',
        url: 'https://www.lakwatsero.com/destinations/hundred-islands-national-park/',
      },
    ],
  },
  {
    slug: 'cape-bolinao-lighthouse',
    name: 'Cape Bolinao Lighthouse',
    town: 'Bolinao',
    category: 'Lighthouse',
    icon: 'lighthouse',
    summary:
      'The second-tallest lighthouse in the Philippines, first lit in 1906 on a headland high above the sea.',
    intro:
      'On Punta Piedra Point in Barangay Patar, a 30.78-metre tower watches over the approach to the Lingayen Gulf. Its light sits 107 metres above the sea and reaches 22 nautical miles out.',
    story: [
      'American, British and Filipino engineers built the lighthouse in the first years of American rule, and it was first lit in 1906.',
      'It is the second-tallest lighthouse in the Philippines, after Cape Bojeador in Ilocos Norte. It burned kerosene for decades before switching to electricity, and the Philippine Coast Guard operates it today.',
    ],
    highlights: [
      'Watch the sunset over the sea from the view deck',
      'Take in wide views of the coast from the promontory',
      'Pair your visit with the beaches and caves of Bolinao',
    ],
    facts: [
      { label: 'Tower height', value: '30.78 m (101 ft)' },
      { label: 'Light above the sea', value: '107 m (351 ft)' },
      { label: 'First lit', value: '1906' },
      { label: 'Range of the light', value: '22 nautical miles' },
    ],
    visit: {
      gettingThere:
        'The lighthouse stands on Punta Piedra Point in Barangay Patar, Bolinao, at the northwestern tip of Pangasinan.',
      bestTime: 'Come in the late afternoon to watch the sun set over the sea.',
      goodToKnow:
        'The Philippine Coast Guard controls access to the tower, and it is not always open to visitors. Check with the Bolinao tourism office before you go.',
    },
    image: {
      name: 'cape-bolinao-lighthouse',
      alt: 'Looking up at the white tower of Cape Bolinao Lighthouse against a cloudy blue sky',
    },
    mapQuery: 'Cape Bolinao Lighthouse, Patar, Bolinao, Pangasinan',
    keywords: [
      'lighthouse',
      'history',
      'heritage',
      'landmark',
      'American period',
      'sunset',
      'view',
      'Patar',
      'Punta Piedra',
      'coast guard',
    ],
    sources: [
      {
        label: 'Wikipedia: Cape Bolinao Lighthouse',
        url: 'https://en.wikipedia.org/wiki/Cape_Bolinao_Lighthouse',
      },
      {
        label: 'Benjie Layug: Cape Bolinao Lighthouse (Pangasinan)',
        url: 'https://benjielayug.com/2011/04/cape-bolinao-lighthouse-pangasinan.html',
      },
    ],
  },
  {
    slug: 'balungao-hot-spring',
    name: 'Balungao Hot Spring',
    town: 'Balungao',
    category: 'Hot spring',
    icon: 'hot-spring',
    summary:
      'Hot and cold spring pools on Mount Balungao, an inactive volcano in the farmlands of eastern Pangasinan.',
    intro:
      'Mount Balungao rises 382 metres from the flat farmland of eastern Pangasinan, about 5 kilometres from the town center. Its resort pairs a 45 °C sulfur spring with cool spring pools.',
    story: [
      'PHIVOLCS lists Mount Balungao as an inactive volcano. The town turned its slopes into the Mt. Balungao Hilltop Adventure resort, where a zigzag road climbs to pools fed by hot and cold springs.',
      'The resort is run by the town, and its income helps fund local services. Most of its visitors come from Pangasinan, Tarlac and Nueva Ecija.',
    ],
    highlights: [
      'Soak in the 45 °C sulfur spring pool',
      'Cool off in the cold spring pools',
      'Ride the zipline on the hillside',
      'Stay the night at the resort hotel',
    ],
    facts: [
      { label: 'Mount Balungao', value: '382 m, inactive volcano' },
      { label: 'Hot spring', value: 'About 45 °C' },
      { label: 'From the town center', value: 'About 5 km' },
    ],
    visit: {
      gettingThere:
        'The resort is on Mount Balungao, about 5 kilometres from the Balungao town center, near the border with Nueva Ecija.',
      bestTime:
        'The hot pools are most comfortable in the cooler months, from about December to February.',
      goodToKnow:
        'Entrance and pool fees change; confirm them with the Balungao tourism office before your trip.',
    },
    image: {
      name: 'balungao-hot-spring',
      alt: 'Illustration of steaming spring pools at the foot of a forested mountain',
    },
    mapQuery: 'Mt. Balungao Hilltop Adventure, Balungao, Pangasinan',
    keywords: [
      'hot spring',
      'cold spring',
      'pool',
      'swimming',
      'resort',
      'zipline',
      'volcano',
      'mountain',
      'relax',
      'wellness',
    ],
    sources: [
      {
        // alpha.pna.gov.ph no longer exists and the agency's new site dropped its 2022 articles,
        // so this links the Internet Archive copy of the same article.
        label:
          'Philippine News Agency: Pangasinan mountain-volcano resort now drawing tourists (2022, archived copy)',
        url: 'https://web.archive.org/web/20220802105510/https://www.pna.gov.ph/articles/1179302',
      },
      {
        label: 'Wikipedia: Mount Balungao',
        url: 'https://en.wikipedia.org/wiki/Mount_Balungao',
      },
    ],
  },
];

export function getSite(slug: string): HeritageSite | undefined {
  return heritageSites.find((site) => site.slug === slug);
}

export const siteHref = (site: Pick<HeritageSite, 'slug'>) => `/sites/${site.slug}/`;

export const directionsUrl = (site: Pick<HeritageSite, 'mapQuery'>) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;

/** Maps a site to the props the Heritage Grid (and its Heritage Cards) need. */
export const toGridItem = (site: HeritageSite): HeritageGridItem => ({
  id: site.slug,
  title: site.name,
  href: siteHref(site),
  town: site.town,
  category: site.category,
  icon: site.icon,
  summary: site.summary,
  image: site.image,
  keywords: site.keywords,
});
