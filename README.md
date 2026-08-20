# Intellisia Technologies — Qrbuddy Next.js Website

A structured App Router website for Intellisia Technologies, based on the supplied Qrbuddy Hospital Pitch Deck and the requested information architecture.

## Included
- Homepage
- Qrbuddy product page
- 9 module pages
- 6 hospital use-case pages
- Contact / walkthrough form
- Hospital operations resource page with SEO keyword clusters and AEO/GEO content model
- Dynamic metadata for modules/use cases
- Sitemap + robots.txt
- `/public/llms.txt` for AI/answer-engine discovery
- Responsive professional UI with no image dependency; dashboard visuals are built in CSS for fast loading

## Run
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
npm start
```

## Important
The contact form is intentionally frontend-only (`action="#"`). Connect it to your CRM/API/form provider before launch.

The copy is grounded in the supplied pitch deck. Claims about pricing, integrations, customers, certifications, AI capabilities or quantified ROI should only be added after Intellisia supplies verified details.
