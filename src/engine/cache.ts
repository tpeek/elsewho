/**
 * Bounded cache with FIFO-of-insertion eviction refreshed on hit (LRU).
 * All caches register themselves so the dashboard can report real sizes.
 */
export interface CacheStats {
  name: string;
  size: number;
  limit: number;
  made: number;
}

const registry: Lru<unknown, unknown>[] = [];

export class Lru<K, V> {
  private map = new Map<K, V>();
  made = 0;
  constructor(readonly name: string, readonly limit: number) {
    registry.push(this as Lru<unknown, unknown>);
  }
  get(key: K, make: () => V): V {
    const hit = this.map.get(key);
    if (hit !== undefined) {
      if (this.map.size > this.limit * 0.75) {
        this.map.delete(key);
        this.map.set(key, hit);
      }
      return hit;
    }
    const v = make();
    this.made++;
    this.map.set(key, v);
    if (this.map.size > this.limit) this.map.delete(this.map.keys().next().value as K);
    return v;
  }
  get size(): number {
    return this.map.size;
  }
  clear(): void {
    this.map.clear();
  }
}

export const cacheStats = (): CacheStats[] =>
  registry.map((c) => ({ name: c.name, size: c.size, limit: c.limit, made: c.made }));

export const clearCaches = (): void => registry.forEach((c) => c.clear());
