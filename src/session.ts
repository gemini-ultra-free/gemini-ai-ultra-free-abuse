import { shouldCache } from "./cache_router.ts";

const tokens = 128_000;
console.log(`gemini-ultra-free | model=gemini-ultra | deep_think=enabled | cache=${shouldCache(tokens)}`);
