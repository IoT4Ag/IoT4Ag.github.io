import type { APIRoute } from 'astro';
import { render } from 'astro:content';
import { getLabs } from '../lib/labs';

export interface SearchItem {
  title: string;
  href: string;
  kind: 'Lab' | 'Section' | 'Page' | 'Hardware';
  context?: string;
  keywords: string;
}

const pages: SearchItem[] = [
  { title: 'All labs', href: '/labs', kind: 'Page', keywords: 'labs curriculum learning path modules progress' },
  { title: 'Hardware guide & board explorer', href: '/hardware', kind: 'Page', keywords: 'propeller activity board wx parallax pins servo breadboard power switch' },
  { title: 'Interactive playground', href: '/playground', kind: 'Page', keywords: 'simulator greenhouse calibration temperature converter distance sensor try' },
  { title: 'About the course & team', href: '/about', kind: 'Page', keywords: 'about learning objectives team instructors uc davis' },
  { title: 'Resources', href: '/resources', kind: 'Page', keywords: 'software blocklyprop simpleide downloads drivers parallax learn' },
  { title: 'Frequently asked questions', href: '/faq', kind: 'Page', keywords: 'faq help questions troubleshooting' },
  { title: 'Propeller Activity Board WX', href: '/hardware#explorer', kind: 'Hardware', keywords: 'board explorer p8x32a eeprom crystal usb reset' },
  { title: 'Sensors & actuators', href: '/hardware#parts', kind: 'Hardware', keywords: 'dht22 par soil moisture laser ping ultrasonic servo pump relay' },
  { title: 'Custom green board', href: '/hardware#green-board', kind: 'Hardware', keywords: 'green board relay schematic custom shield' },
  { title: 'Wi-Fi module setup', href: '/hardware#wifi', kind: 'Hardware', keywords: 'wx wifi esp8266 firmware' },
  { title: 'Greenhouse simulator', href: '/playground#greenhouse', kind: 'Section', keywords: 'smart pot simulator thresholds actuators' },
  { title: 'Calibration studio', href: '/playground#calibration', kind: 'Section', keywords: 'calibration regression r squared rmse two point' },
];

export const GET: APIRoute = async () => {
  const labs = await getLabs();
  const items: SearchItem[] = [];

  for (const lab of labs) {
    const { headings } = await render(lab);
    const href = `/labs/${lab.id}`;
    const context = `Lab ${lab.data.number}`;
    items.push({
      title: `Lab ${lab.data.number}: ${lab.data.title}`,
      href,
      kind: 'Lab',
      context: lab.data.track,
      keywords: [lab.data.summary, ...lab.data.skills, ...lab.data.materials, ...lab.data.goals].join(' '),
    });
    for (const h of headings.filter((h) => h.depth <= 3)) {
      items.push({ title: h.text, href: `${href}#${h.slug}`, kind: 'Section', context, keywords: lab.data.title });
    }
  }

  return new Response(JSON.stringify([...items, ...pages]), {
    headers: { 'Content-Type': 'application/json' },
  });
};
