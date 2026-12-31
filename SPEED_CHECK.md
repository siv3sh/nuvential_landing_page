# Speed and polish check: Nuential

Checked 31 December 2026, production builds.

## Before and after

Lab test: 390 px phone profile, 4x CPU slowdown, 1.6 Mbps and 150 ms delay, Brotli, cold cache, median of 3 runs on a local server.

| Measure | Before | After |
|---|---|---|
| First paint | 0.70 s | 0.72 s |
| Largest paint (LCP) | 2.16 s | 0.72 s |
| Total blocking time | 497 ms | 510 ms (no real change) |
| Layout shift (CLS) | 0 | 0 |
| Download | 440 kB | 402 kB |
| JavaScript | 332 kB | 319 kB |

Blocking time uses software graphics here, so it is not a real-phone figure. INP needs real visitors and was not measured.

## What helped most

1. The hero text is visible at once instead of waiting for JavaScript: main paint 1.4 s sooner.
2. Fonts come from the site, trimmed, with no Google Fonts request.
3. A smaller animation runtime.

## All 48 items

| # | Item | Status |
|---|---|---|
| 1 | Skeleton screens | Already OK. The 3D area has a matching placeholder, `Hero3DWrapper.tsx`. |
| 2 | Optimistic updates | Not needed. No such actions. |
| 3 | Stream AI answers | Not needed. No AI answers on the site. |
| 4 | Debounce search | Not needed. No search. |
| 5 | Virtualize long lists | Not needed. No long lists. |
| 6 | Cut re-renders | Already OK. Hover state stays inside small components. |
| 7 | WebP or AVIF images | Already OK. WebP, 6 to 41 kB each. |
| 8 | Lazy load lower images | Already OK. Lower images are lazy, `ProjectMockup.tsx`. Removed the preload of a 48 px picture. |
| 9 | Split JavaScript | Fixed. Smaller animation runtime (main script 122 to 109 kB gzip). 3D now waits for page load on desktop too. |
| 10 | Unused dependencies | Fixed. Removed `@supabase/supabase-js`, not used anywhere. |
| 11 | Third-party scripts late | Already OK. No third-party scripts. |
| 12 | Self-host fonts | Fixed. Geist and Instrument Serif served from the site; Geist trimmed to weights 400 to 700. Rupee sign kept. |
| 13 | Duplicate API calls | Not needed. No API calls. |
| 14 | Independent requests together | Not needed. No parallel requests. |
| 15 | Paginate results | Not needed. No result lists. |
| 16 | Timeouts on outside calls | Already OK. The contact form sends through our own function, then Web3Forms as backup, each with a time limit. |
| 17 | Background queue | Not needed. No backend. |
| 18 | Compression | Already OK. Brotli confirmed on the live site. |
| 19 | N+1 queries | Not needed. No database. |
| 20 | Indexes | Not needed. No database. |
| 21 | Select needed columns | Not needed. No database. |
| 22 | Pool connections | Not needed. No database. |
| 23 | Redis cache | Not needed. No database. |
| 24 | CDN | Already OK. Vercel. |
| 25 | Browser caching | Already OK. One-year immutable caching confirmed live. |
| 26 | Server or build-time render | Already OK, and now useful: the first screen no longer waits for JavaScript to become visible. |
| 27 | Servers near database | Not needed. No database. |
| 28 | Load balancing | Not needed. Static site. |
| 29 | OpenTelemetry | Not needed. No backend. |
| 30 | Real user monitoring | Recommended. No analytics found in the code. Needs a tool choice and a privacy note. |
| 31 | Slow phone and network test | Fixed baseline and after with an emulated phone. Not tested on a real low-end Android. |
| 32 | Shared edges | Already OK. Two widths, wide and narrow, used consistently. |
| 33 | Title and preview picture | Already OK. Title, description and 1200x630 image. |
| 34 | Smooth animation | Fixed. First-screen entrances are CSS transform and opacity. Reduced motion respected, including delays. |
| 35 | One gray family | Already OK. |
| 36 | One-line buttons | Fixed. Two buttons wrapped at 320 px, `Work.tsx` and `FinalCTA.tsx`. |
| 37 | Smooth gradients | Already OK by eye. |
| 38 | Slashed zeros | Not needed. No code or keys shown. |
| 39 | Overlaps fade together | Already OK. |
| 40 | Readable contrast | Fixed. One red figure was 4.49:1. The pale step numbers 01 to 04 stay as decoration. |
| 41 | Existing colours | Already OK. Fixes use shades already in the palette. |
| 42 | Tab outline | Fixed. Form fields had an almost invisible focus ring, `FinalCTA.tsx`. |
| 43 | No sideways scroll | Already OK at 320, 360, 768 and 1440 px. |
| 44 | No thin small text | Already OK. Nothing under weight 400. The sample product screens use 8 to 11 px text as illustration. |
| 45 | Errors in words | Fixed. Messages were good, but the red field border never appeared. |
| 46 | No page jumping | Already OK. CLS 0. |
| 47 | Tinted shadows | Already OK. Shadows use the ink and indigo tones. |
| 48 | Hanging quotes | Not needed. No quotations. |

## Waiting for approval

- Done on 31 December 2026: phones show the lightweight CSS orb and no longer download the 3D code. Phone download is now 185 kB, JavaScript 102 kB, blocking time 284 ms.
- Add real-visitor speed monitoring. Possible cost, and a privacy note is needed.

## Not checked

- Screenshots were compared at 320, 360, 768 and 1440 px, but are not stored in the repository.
- Real phones, real-visitor data and Safari or Firefox.
- Desktop load times. Only the phone profile was timed.

## Next bottleneck

The 3D orb on desktop (217 kB). Check again after changing the hero, or in three months.
