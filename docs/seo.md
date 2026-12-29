# Portfolio SEO

## Indexing setup

- The public sitemap at [henchoznoe.ch/sitemap.xml](https://henchoznoe.ch/sitemap.xml) lists 14 editorial URLs, covering both homepages and the French and English pages for all six selected projects.
- Each editorial page declares its own canonical URL and the same reciprocal `fr-CH`, `en` and French `x-default` alternates as the sitemap. Metadata and structured data use the localized project content. Project pages with a cover screenshot use it as their social sharing image.
- Production `robots.txt` permits crawling and advertises the sitemap. Vercel preview deployments disallow crawling. The root URL redirects to the selected or preferred language, with French as the fallback.

## Google Search Console audit, December 1, 2026

Property: `henchoznoe.ch`. The baseline below is from before the Aparté Events deployment.

- **Sitemap.** Google last read the submitted sitemap on November 23 and reported success with 12 discovered URLs.
- **Pages.** The report updated November 27 showed 11 indexed URLs and eight exclusions. Four exclusions were the HTTP, HTTPS and `www` root redirects. Two were the crawled assets `/og/fr` and `/apple-icon`. The reported 404 was `/tournaments` on the portfolio domain, which is outside the portfolio routes and sitemap. The only editorial exclusion was `/en/projects/le-caramel-artisanal`, which was discovered and awaiting a crawl in that report.
- **Experience and enhancements.** HTTPS showed zero critical issues, and the profile-page report showed one valid item and zero invalid items. Core Web Vitals lacked enough field data for mobile and desktop.

## After deployment, December 1, 2026

- The public sitemap served all 14 URLs. Search Console accepted the resubmission. Its last processed snapshot still showed 12 discovered URLs and a November 23 read date immediately after submission.
- URL Inspection's live test confirmed that Google can access and index both the [French case study](https://henchoznoe.ch/fr/projets/aparte-events) and the [English case study](https://henchoznoe.ch/en/projects/aparte-events). Search Console accepted both indexing requests and added the URLs to its priority crawl queue. Indexing was pending at the time of verification.

## AI search (GEO), December 28, 2026

**What the engines need.** Google says its AI features rely on the normal index, need no special markup and ignore `llms.txt` ([guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). ChatGPT search needs `OAI-SearchBot` to be allowed ([OpenAI crawlers](https://developers.openai.com/api/docs/bots)). We therefore add no `llms.txt` and no page written only for AI.

**Already in place.** `/fr` returned the full server-rendered page to requests using the user agents of GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Googlebot and Bingbot. This tests the user-agent string, not the engines' real IP addresses. Seven client sites link back to the portfolio.

**Observed visibility (one search tool, a few queries).** `"Noé Henchoz" HEIA-FR` returned GitHub, LinkedIn and the portfolio, along with RocketReach (wrong graduation year) and the dead `links.henchoznoe.ch`. `Noé Henchoz développeur Bulle` and a generic query for a web developer in Bulle did not return the portfolio.

**Changed.** Case studies never named their author in the page body; they now do, with a link to the profile. Titles and descriptions state name, activity and place. The JSON-LD describes one `Person` (activity, school, training, skills) shared by the profile and by each case study, which is now an `Article` with an author and a date. The sitemap has `lastmod`.

**Maintenance.** Update `updated` in `lib/config/projects.ts` when the facts of a case study change, never for a layout change: a false date costs trust.
