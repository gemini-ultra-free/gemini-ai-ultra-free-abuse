# gemini-ultra-free

Desktop workspace client and API router for **Google Gemini Ultra**—combining **1M-token** context caching, **Deep Think** extended reasoning modes, multimodal document/code analysis, and local session profiles.

<p align="center">
<img width="1200" height="900" alt="images1" src="https://github.com/user-attachments/assets/425c4f90-31d6-497f-b87d-22707fc9ca38" />
<img width="1264" height="848" alt="images2" src="https://github.com/user-attachments/assets/17b43db0-ae54-459b-bdfa-649fc8986ded" />


## Workspace Capabilities

- **Long-Context Caching (`src/cache_router.ts`)** — pins repository trees and multi-document prompts inside 1M-token cached prefixes.
- **Deep Think Effort Control (`src/session.ts`)** — switches between fast interactive turns and high-effort reasoning passes.
- **Structured Eval Baselines** — tracks coding-agent and multimodal accuracy across CursorBench, Terminal-Bench, and GraphWalks.

<p align="center">
<img width="1024" height="1024" alt="images3" src="https://github.com/user-attachments/assets/9294599b-a307-4b82-81fa-31e603fbf663" />
<img width="896" height="1200" alt="images4" src="https://github.com/user-attachments/assets/c78ab8e6-ab9a-49cc-b403-eba5295e6b71" />

## Running the Router (TypeScript)

```bash
node --experimental-strip-types src/session.ts
```

<p align="center">
<img width="1376" height="768" alt="images5" src="https://github.com/user-attachments/assets/70d91c0b-b873-4ca5-a507-3c0f4608889d" />
