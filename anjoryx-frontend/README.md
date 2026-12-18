# ANJORYX Technologies — Frontend

Vite, React 18, Tailwind CSS and Framer Motion. The contact form posts to the
Spring Boot `/api/contact` endpoint in `anjoryx-backend`.

## Local setup

```bash
npm install
cp .env.example .env
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run lint
```

## Deploy to Vercel

1. Push this repository to GitHub and import it at vercel.com.
2. Set **Root Directory** to `anjoryx-frontend`. Framework preset: Vite.
3. Add the environment variables below, then deploy.
4. Vite reads variables at build time, so redeploy after changing any of them.

`vercel.json` handles deep links, the old `/projects` URLs, caching and basic headers.

## Environment variables (all public)

| Variable | Needed | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | For online form sending | Backend URL ending in `/api`, over HTTPS. Without it the form opens an email draft. |
| `VITE_SITE_URL` | If the domain is not `www.anjoryx.com` | Canonical and social tags |
| `VITE_CONTACT_EMAIL` | No | Defaults to `anjoryx.tech@gmail.com` |
| `VITE_LINKEDIN_URL`, `VITE_WHATSAPP_URL`, `VITE_GITHUB_URL` | No | Links appear when set. LinkedIn and GitHub have defaults |
| `VITE_ADMISSION_URL`, `VITE_GYMOS_URL`, `VITE_LEADVEXA_URL` | No | Adds a button on the product page. LeadVexa defaults to its Vercel demo |

If you change the domain, also update it in `index.html`, `public/sitemap.xml` and `public/robots.txt`.

## Contact form and backend

Host `anjoryx-backend` with a MySQL database (see its README), then set on the backend:

- `CORS_ALLOWED_ORIGINS` to the website's exact origin(s)
- `MAIL_ENABLED=true`, `MAIL_USERNAME`, `MAIL_PASSWORD` (a Gmail app password), `MAIL_FROM`

Spam protection: a hidden honeypot field in the browser and a per-IP rate limit in the
backend. The limit trusts `X-Forwarded-For`, so check how your host sets that header.

## Editing content

| What | File |
|---|---|
| Services | `src/data/services.js` |
| Products (`status` is `demo` or `planned`) | `src/data/products.js` |
| Portfolio (empty `technology` lists are hidden) | `src/data/projects.js` |
| Navigation, process, principles | `src/data/site.js` |
| Pricing | `src/data/pricing.js` |
| Colours | CSS variables in `src/index.css` |

The LeadVexa preview is a screenshot. Admission and GymOS previews in `src/components/mockups/` are design previews with sample data.
Replace them with real screenshots when you have them.

## Structure

```
src/
  components/  navigation, footer, form, showcases, mockups
  sections/    home page sections
  pages/       one file per route (all but Home are lazy-loaded)
  data/ hooks/ services/ utils/ assets/
```
