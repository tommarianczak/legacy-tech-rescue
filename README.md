# Legacy Tech Rescue

Static marketing site for a UK practice that keeps old systems running and safe. Built with [Astro](https://astro.build) and published as plain HTML, CSS and a little JavaScript.

The working name, domain, prices, phone, email and booking links all live in [`src/config/site.ts`](src/config/site.ts). Change them there. Page copy reads that file, so the name and the prices stay consistent.

## Build

```bash
npm install
npm run build
```

- Build command: `npm run build`
- Output folder: `dist`

`npm run check` rebuilds nothing. Run it after a build. It checks that every page has one H1, a unique title and description, canonical and social tags, parseable JSON-LD, and that the sitemap lists the indexable pages.

`npm run dev` starts a local preview of the source. `npm run preview` serves the `dist` folder.

## Deploy to Cloudflare Pages

This is a static site. No Pages Functions.

From a machine logged into the right Cloudflare account:

```bash
npx wrangler login
npm run build
npx wrangler pages deploy dist --project-name legacy-tech-rescue
```

`npm run deploy` is the same deploy command. The first deploy creates the Pages project if it does not exist yet.

If you connect the GitHub repository instead of uploading, set:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node | 22 or newer |

`public/_headers` is copied into `dist` and sets security headers, including Content-Security-Policy, plus a long cache for fingerprinted assets. `public/_redirects` holds short aliases. The build appends trailing-slash redirects so `/contact` goes to `/contact/`.

## Config the owner must fill in

All of these are in `src/config/site.ts`.

| Value | What to put |
| --- | --- |
| `name` | Trading name. It is "Legacy Tech Rescue" until you rename it. |
| `url` | The real origin, with no trailing slash, such as `https://legacytechrescue.co.uk`. Canonical URLs, Open Graph and `robots.txt` use it. |
| `email` | The inbox for the mailto fallback. It is `hello@example.com` until you change it. |
| `phoneDisplay` and `phoneTel` | The public number. `phoneTel` is the `tel:` value and must include the leading `+`. The current value is a placeholder, not a real line. |
| `whatsappDisplay` and `whatsappNumber` | The WhatsApp number. `whatsappNumber` is digits only, country code included, no plus, for `wa.me`. Also a placeholder. |
| `form.endpoint` | The URL enquiry forms POST to. Leave it empty and the forms fall back to email. When you set it, forms use `multipart/form-data` so the quote form can attach a screenshot. Point the endpoint at `redirect_to` (`https://example.com/thank-you/` until `url` is changed) if you want a thank-you page. |
| `form.turnstileSiteKey` | The Cloudflare Turnstile **site** key. Leave it empty and the widget is not shown. The **secret** key stays on the server that receives the form. Never put the secret in this file. |
| `booking.provider` | `cal.com`, `calendly` or `google-calendar`. The iframe URL is what is embedded. The provider value tells the build how to treat a Cal.com link. |
| `booking.events[].embedUrl` | One URL for each bookable type: free 15-minute triage (`triage`), remote health check (`health-check`), on-site visit (`on-site`) and emergency callback (`emergency`). Leave an URL empty and that type shows a "request a time" form instead. Cal.com example: `https://cal.com/your-name/triage`. Calendly example: `https://calendly.com/your-name/triage`. Google Calendar: the appointment-schedule link. |
| `prices` | Health check from-price, day rate, VAT note and the three care-plan monthly figures. |

Also optional, and hidden when empty: `companyNumber` and `vatNumber`.

### What the form endpoint must do

- Reject the submission if `company_website` is not empty. That field is a honeypot.
- If Turnstile is enabled, verify `cf-turnstile-response` with the secret key on the server.
- Accept the fields the forms send: `name`, `email`, `phone`, `organisation`, `message`, `system`, `service`, `location`, `urgency`, `subject`, and for booking requests `preferred_date`, `preferred_time` and `postcode`.
- The quote form can also send `problem` (repeated), `where`, and `attachment`.
- Do not trust the browser to have blocked spam. The honeypot and Turnstile are only useful if the server checks them.

## Pages

The build writes one HTML file per page, including a landing page for each legacy system, a page for each service, and a page for each town plus UK-wide remote support. `dist/sitemap-index.xml` lists the indexable URLs. The 404 and thank-you pages are `noindex` and are not in the sitemap.
