export interface CachePrefix {
  key: string;
  tokenCount: number;
  ttlMinutes: number;
}

export function shouldCache(tokenCount: number): boolean {
  return tokenCount >= 32_768 && tokenCount <= 1_000_000;
}
