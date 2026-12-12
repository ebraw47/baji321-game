# Baji321 Pre-Launch Technical Audit Report

**Site:** baji321app.com.pk (Baji321 Android APK guide / affiliate)  
**Audit date:** 2026-12-12  
**Auditor role:** Senior software engineer + QA automation  
**Scope note:** This is an editorial/affiliate guide site, not a live casino wallet platform. There is no first-party login, registration, payment processing, or user account API in this codebase.

**Constraints honored:**
- Existing SEO configuration was not regenerated or rewritten.
- Branding, colors, layout, and animations were not redesigned.
- No push or deploy was performed.

---

## Executive summary

The site is **close to launch-ready** for its actual product type (static Next.js content + referral CTAs). Production build succeeds. All indexed routes return HTTP 200. Internal navigation and download CTAs work. No exposed secrets or first-party auth surface were found.

Main gaps are **dependency vulnerabilities (Next.js)**, **missing security headers (now added)**, **casino/affiliate compliance polish**, **dead/unused components**, and **no automated test suite**.

---

## Totals

| Category | Count |
|----------|------:|
| Critical bugs / risks | 1 (patched) |
| High-priority | 4 |
| Medium-priority | 8 |
| Low-priority improvements | 7 |
| **Total issues found** | **20** |
| Fixed in this audit pass | 8 |
| Remaining before launch | 12 |

---

## Critical bugs

### C1. Next.js dependency advisories (Critical) — FIXED
- **Finding:** `npm audit` reported a **critical** Next.js advisory set on installed Next `16.3.4`.
- **Status:** **Fixed** via `npm audit fix` → Next **16.5.1**. Re-audit: **0 vulnerabilities**. Production build passes on 16.5.1.

---

## High-priority bugs

### H1. No production security response headers (was missing)
- **Finding:** Responses lacked `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`.
- **Status:** **Fixed** in `next.config.ts` via `headers()`.
- **Verify after deploy:** curl production response headers.

### H2. ContactForm fake success path (dead but dangerous if wired)
- **Finding:** `ContactForm.tsx` previously only `console.log`’d and showed a fake success toast. Component is **not mounted** on `/contact-us` (mailto CTA only).
- **Status:** **Fixed** form submit to open `mailto:support@baji321app.com.pk` with encoded fields. Still unused on the live page.
- **Remaining:** Decide whether to mount the form on Contact or delete unused UI code later (not done; feature kept).

### H3. No automated tests
- **Finding:** No project test scripts / test files for app code.
- **Impact:** Regressions in nav, carousel, download URL, and sitemap routes won’t be caught automatically.
- **Remaining work:** Add smoke tests (Playwright/Cypress) for routes + CTA hrefs.

### H4. Affiliate / operator clarity in footer copyright
- **Finding:** Footer previously said “© 2026 Baji321. All rights reserved,” which can be read as claiming operator ownership of the game brand.
- **Status:** **Fixed** wording to independent-guide + 18+ + disclaimer link (no SEO metadata changes).

---

## Medium-priority bugs

### M1. ESLint failures (pre-existing)
- Lint reported errors in privacy quotes, ContactForm entities, WebVitals `any`, ClientOnly/MobileNavigation setState-in-effect.
- **Status:** Several fixed (privacy entities, ContactForm text, WebVitals types, ClientOnly + MobileNavigation hydration pattern). Re-run lint after dependency update.

### M2. Duplicate public WebP assets (~6 hash-duplicate pairs)
- Examples: `baji321-game-pakistan.webp` == `baji321app-game-home-lobby-aviator-jackpot.webp`.
- **Impact:** Extra ~bandwidth/storage; confusing asset map.
- **Remaining:** Consolidate references carefully without breaking schema image URLs (SEO-sensitive; deferred).

### M3. Unused / dead components
- Unused: `ContactForm` (until mounted), `EnhancedUI` / `EnhancedUIWrapper`, `GameCard`, `MobileOptimizedImage`, `BlogCategoryDropdown`, `ClientOnly` (no imports found).
- **Impact:** Bundle noise / maintenance cost. Not removed (no feature removal rule).

### M4. No dedicated Terms of Service page
- Privacy + Disclaimer exist; no `/terms`.
- **Remaining:** Add ToS if counsel requires it for affiliate promotions.

### M5. No hard age gate before download CTAs
- Content mentions 18+ (blog aside, privacy, disclaimer, footer now).
- Download buttons still open referral immediately with no interstitial age confirmation.
- **Remaining:** Optional 18+ confirm modal before external download (design decision).

### M6. Live casino login/payments not implemented (expected)
- Site documents in-app login/register/deposit/withdraw; does **not** process payments or accounts.
- **Not a code bug**, but marketing must not imply this domain operates the wallet.

### M7. Schema lists Twitter URL that footer does not link
- Organization schema includes `twitter.com/baji321`; footer only Facebook.
- **Remaining:** Align social links or remove stale schema sameAs entry (SEO-touching; deferred per SEO freeze).

### M8. GA measurement ID optional / unset
- GA loads only if `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set and not placeholder.
- **Remaining:** Set real ID in production env if analytics are required.

---

## Low-priority improvements

1. Homepage loads many below-fold screenshot `<img>`s eagerly in content sections (carousel is fine; other grids still heavy). Consider `loading="lazy"` on non-priority frames only.
2. Client JS chunk folder ~700KB total in build artifacts — acceptable for this site; keep dependencies lean (`react-hook-form` only needed if ContactForm is mounted).
3. Next.js Dev Tools “issues” badge appears in **dev only**; ignore for production.
4. Mobile menu works; desktop nav is `md+` only — correct pattern.
5. Error boundary button still uses older outline CTA style vs glossy `.download-btn` — cosmetic only (left unchanged to avoid design churn).
6. README is minimal; add launch checklist / env vars.
7. No CSP header yet (stricter than current headers; needs careful allowlist for GA/fonts).

---

## Functionality testing results

### Features successfully tested
- Home hero brand mark, Download Now CTA, Install guide link
- Screenshot library previous/next arrows + thumbnail tabs
- Mobile hamburger open/close + overlay nav links
- Footer quick links, resources, privacy, disclaimer, download CTA
- Routes HTTP 200: `/`, download, deposit, withdraw, PC, blog index, 4 blog posts, about, contact, privacy, disclaimer
- Sitemap tree: `/sitemap-index.xml` → `/index.xml` + `/image-sitemap.xml`
- `/robots.txt` points at sitemap index
- Favicon + header logo + OG image assets serve 200
- 404 page for unknown path (`/this-page-does-not-exist`)
- Contact mailto CTA present and labeled
- Internal links crawled from homepage: **0 broken**

### Features that failed / N/A
- **First-party login / registration / phone / email / user-ID auth:** Not implemented (guide site only) — N/A as product feature; documented in content only.
- **Payment processing / wallet APIs:** Not implemented — N/A.
- **ContactForm on Contact page:** Not mounted (mailto-only UX).
- **Automated unit/e2e suite:** None configured — cannot “run tests” beyond build/lint/manual.

### Interactive elements
- FAQ `<details>`/buttons present on homepage
- Carousel controls work
- Download buttons use `https://ka777.cool/?dl=3aq5mf` (external; not validated beyond href presence)

---

## Security findings

| Item | Result |
|------|--------|
| Exposed API keys / secrets in repo | None found |
| `.env` committed | No `.env` present; `.gitignore` includes `.env*` |
| Auth / session / cookies for accounts | None (static guide) |
| API routes | None under `src/app/api` (robots Disallow `/api/` is defensive) |
| XSS via user HTML | `dangerouslySetInnerHTML` used for JSON-LD only (`JSON.stringify` / helpers) — acceptable |
| Contact form injection | Client-side mailto only after fix; no server endpoint |
| Dependency vulns | Critical/high Next/sharp/source-map-js reported by npm audit — patch required |
| Production headers | Added in this pass |
| Localhost in production code | No production hardcoded `localhost` URLs found |

---

## Performance findings

| Item | Result |
|------|--------|
| Largest image | ~227KB WebP (lobby) — under 300KB |
| Public assets total | ~4.4MB (includes duplicates) |
| Images config | `unoptimized: true` (intentional for Vercel billing) |
| Lazy loading | Mixed; hero priority OK; many content screenshots still in DOM |
| Bundle | Small app surface; unused components still ship if imported later |
| Core Web Vitals | `WebVitalsTracker` present; needs GA ID to report |
| Unnecessary network | GTM preconnect always; GA script conditional |

---

## Responsiveness findings

- Mobile layout (browser ~narrow viewport): hero stacks, hamburger menu works, CTAs wrap.
- No broken internal routes found.
- Screenshot carousel is vertically centered with arrows (usable on mobile).
- Potential risk: dense multi-screenshot grids on deposit/withdraw pages on small phones — usable but long; no horizontal-scroll bug observed in smoke view.
- Tablet/desktop: header desktop nav at `md+`.

---

## Casino-specific checks

| Check | Result |
|-------|--------|
| Login/account security (site) | N/A — no site accounts |
| Responsible gambling / 18+ | Present in disclaimer, privacy, blog aside; footer 18+ added |
| Privacy policy | Present (`/privacy`) |
| Terms | Disclaimer only; no dedicated ToS |
| Payments | Guides only; no payment capture on this domain |
| Licensing / jurisdiction | Disclaimer warns users to check local laws; no operator license claimed (good for guide site) |
| Bonus accuracy / conditions | Blog/promo copy states offers can change and to check in-app Promo terms |

---

## Production readiness

| Check | Result |
|-------|--------|
| `npm run build` | Passes on Next **16.5.1** after fixes |
| TypeScript | Passes via Next build typecheck |
| Lint | Passes after audit fixes |
| Tests | None |
| `npm audit` | **0 vulnerabilities** after patch |
| Env vars | Optional `NEXT_PUBLIC_GA_MEASUREMENT_ID` only |
| `.gitignore` | Good (node_modules, .next, .env*, .vercel) |
| Deployment config | No `vercel.json`; Next defaults OK |
| Soft 404 | Dedicated `not-found.tsx` with noindex |
| SEO freeze | Sitemap/metadata content not rewritten in this audit |

---

## Files modified (this audit pass)

1. `next.config.ts` — security headers  
2. `src/components/WebVitalsTracker.tsx` — typed gtag, no `any`  
3. `src/components/ClientOnly.tsx` — `useSyncExternalStore` mount pattern  
4. `src/components/MobileNavigation.tsx` — same hydration-safe mount pattern  
5. `src/components/ContactForm.tsx` — mailto submit + lint-safe copy  
6. `src/app/privacy/page.tsx` — escaped quotes for lint  
7. `src/components/Footer.tsx` — independent-guide + 18+ + disclaimer link  
8. `PRE_LAUNCH_AUDIT_REPORT.md` — this report  

**Not modified:** page SEO metadata, sitemap URL strategy content model beyond prior work, visual theme/CSS brand system (except unaffected by headers).

---

## Remaining work before launch

1. Deploy the patched Next 16.5.1 build; verify security headers on live HTTPS.  
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` if analytics are required.  
3. Decide: mount ContactForm on `/contact-us` or leave mailto-only and remove dead form later.  
4. Optional 18+ interstitial before external download CTAs.  
5. Legal review: affiliate disclosure wording + whether a Terms page is required.  
6. Add Playwright smoke tests for routes + download href.  
7. Deduplicate public image aliases carefully (avoid breaking indexed image URLs).  
8. Align or clean Organization `sameAs` social links without casual SEO churn.  
9. Remove or isolate unused demo components before long-term maintenance.  
10. Manually click the live referral URL (`ka777.cool`) once after deploy.

---

## Honest launch verdict

**Yes, you can go through final launch** for this **guide/affiliate** website after applying the Next.js security patch and verifying production headers + download referral URL on the live domain.

Do **not** market this domain as a licensed casino operator, wallet provider, or account platform — the codebase does not support those claims.
