/**
 * Icon artwork: 24×24 grid, 2px round strokes, drawn for this project.
 * Shapes only. Color, size and accessibility are handled by <Icon>.
 */
export const icons = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </>
  ),
  menu: <path d="M4 6.5h16M4 12h16M4 17.5h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  'arrow-left': <path d="M19 12H5M11 5l-7 7 7 7" />,
  external: (
    <path d="M14 4h6v6M20 4l-8.5 8.5M18 13.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5.5" />
  ),
  'map-pin': (
    <>
      <path d="M12 21.5s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  island: (
    <>
      <path d="M9.5 17v-2.5c-3 0-5-1.5-5-3.5 0-2.6 3.4-4.5 7.5-4.5s7.5 1.9 7.5 4.5c0 2-2 3.5-5 3.5V17" />
      <path d="M3 20c2 0 2.5-1.5 4.5-1.5S10 20 12 20s2.5-1.5 4.5-1.5S19 20 21 20" />
    </>
  ),
  lighthouse: (
    <>
      <path d="M10 10.5 9 20.5M14 10.5l1 10M7.5 20.5h9M9 10.5h6M10.5 10.5V8h3v2.5M10 8l2-2.5L14 8" />
      <path d="M3.5 6.5 7 8.5M20.5 6.5 17 8.5" />
    </>
  ),
  'hot-spring': (
    <>
      <path d="M4.5 14.5c0 2.8 3.4 5 7.5 5s7.5-2.2 7.5-5" />
      <path d="M8.5 12.5c-1.2-1.2-1.2-2.3 0-3.5s1.2-2.3 0-3.5M12 12.5c-1.2-1.2-1.2-2.3 0-3.5s1.2-2.3 0-3.5M15.5 12.5c-1.2-1.2-1.2-2.3 0-3.5s1.2-2.3 0-3.5" />
    </>
  ),
} as const;

export type IconName = keyof typeof icons;
