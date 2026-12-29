import { bench, type BenchKind, type BenchResult } from '../engine/bench';

/** A separate worker, so a benchmark never slows down the page or its cache. */
self.onmessage = (e: MessageEvent<{ kinds: BenchKind[]; ms: number; time: number; salt: number }>) => {
  const { kinds, ms, time, salt } = e.data;
  for (const kind of kinds) {
    bench(kind, ms / 4, time, salt + 99);
    const r: BenchResult = bench(kind, ms, time, salt);
    self.postMessage(r);
  }
  self.postMessage(null);
};
