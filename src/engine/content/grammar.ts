import type { Rng } from '../hash';

/**
 * A tiny template language.
 *
 *   {a|b|c}      one of several alternatives, nestable, options may be empty
 *   [slot]       a lexicon entry or a fact from the context. The same slot
 *                always gives the same value within one post; add a digit
 *                ([food2]) for a different draw
 *   <a,!b>       leading conditions: a must hold, b must not
 *
 * Templates are plain text in library.ts, one per line, so growing the world
 * is a matter of adding lines.
 */
export type Node = string | { alt: Node[][] } | { slot: string };
export interface Template {
  need: string[];
  not: string[];
  nodes: Node[];
  source: string;
}

export function parseTemplate(line: string): Template {
  let src = line.trim();
  const need: string[] = [];
  const not: string[] = [];
  if (src.startsWith('<')) {
    const end = src.indexOf('>');
    for (const c of src.slice(1, end).split(',')) (c.startsWith('!') ? not : need).push(c.replace('!', '').trim());
    src = src.slice(end + 1).trim();
  }
  if (src.includes('[s]')) need.push('subject');
  let i = 0;
  const seq = (stop: string): Node[] => {
    const nodes: Node[] = [];
    let text = '';
    const flush = () => {
      if (text) nodes.push(text);
      text = '';
    };
    while (i < src.length && !stop.includes(src[i])) {
      const ch = src[i];
      if (ch === '{') {
        flush();
        i++;
        const alt: Node[][] = [];
        for (;;) {
          alt.push(seq('|}'));
          if (src[i++] !== '|') break;
        }
        nodes.push({ alt });
      } else if (ch === '[') {
        flush();
        const end = src.indexOf(']', i);
        nodes.push({ slot: src.slice(i + 1, end) });
        i = end + 1;
      } else {
        text += ch;
        i++;
      }
    }
    flush();
    return nodes;
  };
  return { need, not, nodes: seq(''), source: line };
}

const cache = new WeakMap<object, Template[]>();
/** Parse a block of templates (one per line) once. */
export function templates(block: { text: string }): Template[] {
  let t = cache.get(block);
  if (!t) {
    t = block.text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map(parseTemplate);
    cache.set(block, t);
  }
  return t;
}

export interface Resolver {
  has(condition: string): boolean;
  slot(name: string): string;
}

export function expand(nodes: readonly Node[], r: Rng, ctx: Resolver): string {
  let out = '';
  for (const n of nodes) {
    if (typeof n === 'string') out += n;
    else if ('alt' in n) out += expand(n.alt[r.int(n.alt.length)], r, ctx);
    else out += ctx.slot(n.slot);
  }
  return out;
}

export const fits = (t: Template, ctx: Resolver): boolean => t.need.every((c) => ctx.has(c)) && !t.not.some((c) => ctx.has(c));

/** Pick a template whose conditions hold; more specific ones are favoured. */
export function choose(list: readonly Template[], r: Rng, ctx: Resolver): Template | null {
  let total = 0;
  let pick: Template | null = null;
  for (const t of list) {
    if (!fits(t, ctx)) continue;
    const w = 1 + 1.4 * t.need.reduce((n, c) => n + (c === 'subject' || c === 'known' ? 0.1 : 1), 0);
    total += w;
    if (r.f() * total < w) pick = t; // weighted reservoir sampling
  }
  return pick;
}
