export const SITE = {
  name: 'IoT4Ag',
  tagline: 'Learn the Internet of Things by building smart agriculture systems',
  description:
    'A free, hands-on course on the Internet of Things for agriculture. Program a microcontroller, read real sensors, drive actuators and build a smart plant pot, step by step.',
  org: 'UC Davis · Biological & Agricultural Engineering',
  repo: 'https://github.com/IoT4Ag/IoT4Ag.github.io',
  lab: 'https://github.com/UCDavis-AgTech-Lab',
};

export const NAV = [
  { label: 'Labs', href: '/labs' },
  { label: 'Hardware', href: '/hardware' },
  { label: 'Playground', href: '/playground' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/resources' },
] as const;

export const TRACKS = {
  Foundations: { color: 'var(--track-foundations)', icon: 'blocks', blurb: 'Set up your tools and learn to think in code.' },
  Sensing: { color: 'var(--track-sensing)', icon: 'thermometer', blurb: 'Measure the world: temperature, light, distance, moisture.' },
  Actuation: { color: 'var(--track-actuation)', icon: 'cog', blurb: 'Make things happen: motors, pumps and relays.' },
  Data: { color: 'var(--track-data)', icon: 'chart-line', blurb: 'Trust your data: accuracy, calibration and dashboards.' },
  Capstone: { color: 'var(--track-capstone)', icon: 'sprout', blurb: 'Bring it all together in a self-regulating smart pot.' },
} as const;

export type Track = keyof typeof TRACKS;

/** Prefix an internal path with the configured deploy base (empty when served from the domain root). */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/** Strip the deploy base from a pathname so it can be compared with NAV hrefs. */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return (p.replace(/\/$/, '') || '/');
}
