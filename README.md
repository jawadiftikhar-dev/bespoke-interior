# Bespoke Interior

**A free luxury interior-design website template** built with plain HTML, CSS, and vanilla JavaScript. Twenty-three responsive pages, self-hosted open-source fonts and images, SEO-ready markup, and zero dependencies or build steps.

[**Live demo**](https://jawadiftikhar-dev.github.io/bespoke-interior/) · [**Download / clone on GitHub**](https://github.com/jawadiftikhar-dev/bespoke-interior)

![Bespoke Interior template preview](assets/images/salon-travertine.webp)

## Highlights

- **23 pages**: home, about, services, projects (6 case studies), team, journal (3 essays), pricing, FAQ, contact, 404, thank-you, privacy, terms, cookies
- **Fully responsive** from 360px phones to 1920px displays with fluid tokens and breakpoints for every section
- **Accessible**: skip links, landmarks, visible focus states, native `<details>` FAQ, keyboard navigation, reduced-motion support, WCAG AA contrast
- **SEO-ready**: unique titles and descriptions, canonical URLs, Open Graph and Twitter cards, structured data (ProfessionalService, FAQPage, BreadcrumbList, BlogPosting), `sitemap.xml`, `robots.txt`, web manifest
- **Fast**: no frameworks, no remote images or fonts, lazy-loaded imagery, `font-display: swap`, hero images at high fetch priority
- **Self-hosted assets**: custom interior photography, team portraits and avatars created for this project; a typographic monogram brand mark; Cormorant Garamond and Manrope in `assets/fonts/`
- **Pure static**: deploy anywhere that serves files

## Download & run

```bash
git clone https://github.com/jawadiftikhar-dev/bespoke-interior.git
cd bespoke-interior
python -m http.server 8080
```

Open <http://localhost:8080>. Any static server works; no installation step.

## Customise

- **Design tokens** live in `styles/design-system.css` (colour, type scale, spacing, shadows, motion). Change a token and the whole site follows.
- **Content** is plain HTML in each page.
- **Fonts**: swap the `@font-face` blocks and the `--font-serif` / `--font-sans` tokens.
- **Images**: replace files in `assets/images/` (keep the names, or update the paths). The brand mark lives in `assets/brand/` with PNG icons in `assets/icons/`.
- **Forms**: `scripts/forms.js` is a front-end demo. Point `data-redirect` or the submit handler at your form service.
- **Domain**: canonical URLs, Open Graph URLs, JSON-LD, and `sitemap.xml` currently use `https://jawadiftikhar-dev.github.io/bespoke-interior`. Replace it with your own before launch.
- **Social links** are placeholders (`href="#"`).

## Structure

```
├── index.html                     Home (immersive landing)
├── about.html · services.html · projects.html · team.html
├── journal.html · pricing.html · faq.html · contact.html
├── project-*.html                 Six case studies
├── journal-*.html                 Three essays
├── privacy.html · terms.html · cookies.html
├── thank-you.html · 404.html
├── sitemap.xml · robots.txt · site.webmanifest
├── assets/  images · fonts · favicon
├── styles/  design-system · global · main · responsive · site · …
└── scripts/ core · reveals · interactive · init · site · forms
```

## Deploy

This template is published with **GitHub Pages** from the `main` branch. Fork the repository, enable Pages under **Settings → Pages**, and your copy appears at `https://<user>.github.io/<repo>/`. Netlify, Vercel, Cloudflare Pages, or a plain server work equally well.

## Credits & licenses

- **Design & code**: [Jawad Iftikhar](https://www.jawadiftikhar.com) · MIT License (see `LICENSE`)
- **Imagery**: original artwork created by Jawad Iftikhar for Bespoke Interior, © 2026 Jawad Iftikhar / Bespoke Interior (see `ASSET-LICENSES.md`)
- **Brand identity**: custom serif monogram by Jawad Iftikhar, also © 2026 Jawad Iftikhar / Bespoke Interior
- **Fonts**: Cormorant Garamond and Manrope, SIL Open Font License 1.1 (Google Fonts)

The atelier is based in Islamabad, Pakistan; the contact details on the site are the studio's.

## Want a fully custom website?

This template is a starting point. I build fully customised websites with premium design, full integrations, CMS, e-commerce, booking systems, and everything in between.

- **Website**: [jawadiftikhar.com](https://www.jawadiftikhar.com)
- **Contact**: [jawadiftikhar.com/#contact](https://www.jawadiftikhar.com#contact)
- **Email**: [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp**: [+92 307 6987496](https://wa.me/923076987496)
- **All projects**: [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

If you want to make this template yours, hire me to tailor it to your brand.
