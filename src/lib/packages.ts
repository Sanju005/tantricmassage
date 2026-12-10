import { getPopup } from './tree';

/** Package summaries for the "See packages" quiz, read from the package popups of the export. */
export interface PackageInfo {
  id: string;
  name: string;
  rating: number;
  highlights: string[];
  period: string;
  /** session length range in hours, e.g. 1.5–2 */
  min: number;
  max: number;
  normal: string;
  promo: string;
  page: string;
}

export const AUDIENCE = {
  lady: { ids: ['267', '307', '320'], page: '/ladies/' },
  couple: { ids: ['850', '853'], page: '/couple/' },
} as const;

/** "1.30" means 1 h 30 min, "0.45" means 45 min */
const hours = (s: string) => {
  const [h, m = '0'] = s.split('.');
  return Number(h) + Number(m.padEnd(2, '0')) / 60;
};

const price = (s: string) => {
  const m = s.match(/RM\s*([\d,]+)(?:\.(\d+))?/);
  return m ? `RM ${m[1]}` : '';
};

function walk(nodes: any[], out: any[] = []): any[] {
  for (const n of nodes) {
    out.push(n);
    if (n.c) walk(n.c, out);
  }
  return out;
}

export function packageInfo(id: string, page: string): PackageInfo {
  const p = getPopup(id);
  if (!p) throw new Error(`Package popup ${id} missing`);
  const all = walk(p.tree as any[]);
  const heads = all.filter((n) => n.t === 'h').map((n) => n.text as string);
  const lists = all.filter((n) => n.t === 'list').map((n) => (n.items as { text: string }[]).map((i) => i.text));
  const hl = lists.find((l) => /^highlights/i.test(l[0] ?? '')) ?? [];
  const periodIdx = all.findIndex((n) => n.t === 'h' && /session period/i.test(n.text));
  const periodList = all.slice(periodIdx + 1).find((n) => n.t === 'list');
  const period = (periodList?.items?.[0]?.text ?? '').replace(/^approx\.?\s*/i, '').trim();
  const nums = (period.match(/\d+(?:\.\d+)?/g) ?? ['1']).map(hours);
  const stars = all.find((n) => n.t === 'stars');
  return {
    id,
    name: heads[0].replace(/\s*PACKAGE$/i, ''),
    rating: Number(stars?.rating ?? 5),
    highlights: hl.slice(1).map((s) => s.replace(/™/g, '')),
    period: `Approx. ${period}`,
    min: Math.min(...nums),
    max: Math.max(...nums),
    normal: price(heads.find((h) => /normal price/i.test(h)) ?? ''),
    promo: price(heads.find((h) => /promotion price/i.test(h)) ?? ''),
    page,
  };
}

export function audiencePackages(who: keyof typeof AUDIENCE): PackageInfo[] {
  const a = AUDIENCE[who];
  return a.ids.map((id) => packageInfo(id, a.page));
}
