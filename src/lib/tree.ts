import { bookingText } from '../config';
import popups from '../data/popups.json';

export type Node = { t: string; c?: Node[]; [k: string]: any };
export type PageData = { slug: string; title: string; seoTitle: string; description: string; date: string; modified: string; ogImage?: string | null; tree: Node[] };

const POPUP_BY_NAME: Record<string, string> = {};
for (const p of Object.values(popups as Record<string, { id: string; title: string }>)) POPUP_BY_NAME[p.title.toUpperCase()] = p.id;

/** Popup ids that are package detail sheets (rendered inline as <details>). */
export const PACKAGE_POPUPS = new Set(['307', '850', '267', '970', '977', '853', '320']);
export const CHOOSE_PACKAGE_POPUP = '1625';
export const QUOTE_POPUP = '1935';

export function getPopup(id: string): { id: string; title: string; tree: Node[] } | undefined {
  return (popups as any)[id];
}

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x));

/**
 * Prepare an Elementor tree for rendering:
 *  - the first heading becomes the page H1 (the old site had no H1 on most pages), other H1s become H2
 *  - age-gate forms ("Type Your Age" + SEE FULL PACKAGE) are linked to the package sheet named in their column
 */
export function prepare(tree: Node[], { h1 = true } = {}): Node[] {
  const out = clone(tree);
  let first = h1;
  const walk = (nodes: Node[], columnHeading?: string) => {
    // review form removed: drop its heading too
    for (let i = nodes.length - 1; i >= 0; i--) if (nodes[i].t === 'h' && /^Write Review/i.test(nodes[i].text)) nodes.splice(i, 1);
    for (const n of nodes) {
      if (n.t === 'h') {
        if (first) { n.tag = 'h1'; first = false; }
        else if (n.tag === 'h1') n.tag = 'h2';
      }
      if (n.t === 'html') n.html = styleHtml(n.html);
      if (typeof n.href === 'string') n.href = bookingHref(n.href);
      if (n.t === 'column') {
        const heading = (n.c || []).find((k) => k.t === 'h' && POPUP_BY_NAME[String(k.text).replace(/\s*PACKAGE$/i, '').toUpperCase()]);
        walk(n.c || [], heading ? POPUP_BY_NAME[String(heading.text).replace(/\s*PACKAGE$/i, '').toUpperCase()] : columnHeading);
        continue;
      }
      if (n.t === 'form' && n.fields?.length === 1 && /age/i.test(n.fields[0].placeholder || '') && columnHeading) {
        n.t = 'package-details';
        n.popup = columnHeading;
      }
      if (n.c) walk(n.c, columnHeading);
    }
  };
  walk(out);
  const res = pruneEmail(out);
  markSubheadings(res);
  return res;
}

/** A heading directly after another heading is a subtitle (rose, smaller) – as on the old site. */
function markSubheadings(nodes: Node[]) {
  nodes.forEach((n, i) => {
    const prev = nodes[i - 1];
    if (n.t === 'h' && prev?.t === 'h' && !n.cta && prev.tag !== 'p' && !/^PACKAGE$/i.test(n.text)) n.sub = true;
    if (n.c) markSubheadings(n.c);
  });
}

/** Package price lines and notes get the old site's styling (struck-through normal price, 18+ note box). */
function styleHtml(html: string): string {
  const price = html.match(/^<p>(RM\s*[\d.,]+)\s*(?:<br>)?\s*((?:Offer Price\s*)?RM\s*[\d.,]+)<\/p>$/);
  if (price) return `<p class="price"><del>${price[1]}</del> <strong>${price[2]}</strong></p>`;
  if (/only for 18\+/.test(html)) return html.replace('<p>', '<p class="note-18">');
  if (/^<p>(Offer Valid|Approx|⇣)/.test(html)) return html.replace('<p>', '<p class="small">');
  return html;
}

/** No email booking: drop mailto links/buttons and any column or section left empty. */
function pruneEmail(nodes: Node[]): Node[] {
  return nodes
    .filter((n) => !(['h', 'btn'].includes(n.t) && String(n.href || '').startsWith('mailto:')))
    .map((n) => (n.c ? { ...n, c: pruneEmail(n.c) } : n))
    .filter((n) => !(['section', 'container', 'column'].includes(n.t) && n.c && n.c.length === 0));
}

/** Plain text of a subtree (for FAQ schema etc.). */
export function findAll(tree: Node[], type: string): Node[] {
  const res: Node[] = [];
  const walk = (ns: Node[]) => ns.forEach((n) => { if (n.t === type) res.push(n); if (n.c) walk(n.c); });
  walk(tree);
  return res;
}

export function resolveHref(href: string): string {
  if (!href) return '';
  if (href.startsWith('popup:')) {
    const id = href.slice(6);
    if (id === CHOOSE_PACKAGE_POPUP) return '/packages/';
    if (id === QUOTE_POPUP) return '/anonymous-booking/#booking-form';
    return '';
  }
  if (href === '/packages') return '/packages/';
  // normalise internal links to trailing-slash form
  if (/^\/[^#?]*[^/#?]$/.test(href) && !/\.\w+$/.test(href)) return href + '/';
  return href;
}

export const strip = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Package booking links from the export ("Hi 🙂..I would like to book DAY package for lady?")
 * get the new message text, cleanly percent-encoded.
 */
export function bookingHref(href: string): string {
  const m = href.match(/^(.*?[?&])text=.*?book\s+(\w+)\s+package\s+for\s+(?:a\s+)?(\w+)/i);
  if (!m) return href;
  return `${m[1]}text=${encodeURIComponent(bookingText(`${m[2].toUpperCase()} package for ${m[3].toLowerCase()}`))}`;
}
