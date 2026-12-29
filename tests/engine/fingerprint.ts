import { postWindow } from '../../src/engine/activity';
import { api, keyOf } from '../../src/engine/api';
import { getMember } from '../../src/engine/family';
import { avatarSvg } from '../../src/engine/visuals/avatar';
import { portraitOn } from '../../src/engine/visuals/portrait';
import { SCENE_NAMES, sceneSvg } from '../../src/engine/visuals/scenes';

const NOW = Date.UTC(2026, 11, 28, 15);

/** FNV-1a over the JSON of a value: enough to notice any change at all. */
const digest = (x: unknown): string => {
  const s = JSON.stringify(x);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, '0');
};

/** A sample of everything a visitor could have bookmarked. */
export function fingerprint(): Record<string, string[]> {
  const w = postWindow(NOW - 86_400_000 * 900, NOW);
  const ids = Array.from({ length: 24 }, (_, i) => 1 + ((i * 84_271_973) % 2_000_000_000));
  const refs = Array.from({ length: 24 }, (_, i) => w.at((i * 7_919_001_337_001) % w.total));
  return {
    totals: [2009, 2014, 2020, 2026].map((y) => digest(api.pulse(Date.UTC(y, 6, 1, 9)))),
    people: ids.map((id) => digest(api.person(id, NOW))),
    friends: ids.slice(0, 12).map((id) => digest(api.friends(id, NOW, 0, 40, null))),
    posts: refs.map((r) => digest(api.post(keyOf(r), NOW))),
    faces: refs.slice(0, 12).map((r) => digest(avatarSvg(portraitOn(getMember(r.slot), r.day)))),
    scenes: SCENE_NAMES.map((scene, seed) => digest(sceneSvg({ scene, seed, hour: seed % 24, sky: 'sunny', place: seed }))),
    feed: [digest(api.feed(NOW, NOW, 6, null))],
    trending: [digest(api.trending(NOW, null, 20))],
  };
}
