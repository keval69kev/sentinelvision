# SentinelVision — Free Deployment & SEO Launch Checklist

This folder (`commercial/website/`) is a zero-dependency static site built for fast Core Web Vitals and multi-page B2B Google SEO.

## 1. Set Your Real Contact Info (1 File, 60 Seconds)
Edit [`js/config.js`](./js/config.js) before deploying:
- `whatsappNumber` — your real WhatsApp Business number (`91` + 10 digits)
- `displayPhone` — formatted phone number shown in the footer
- `salesEmail` — your real founder inbox
- `formEndpoint` — optional free [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) URL (even if left blank, every form generates an instant pre-filled WhatsApp + Email dispatch so zero leads are lost)
- If your domain is not `sentinelvision.in`, find-and-replace `https://sentinelvision.in` across `*.html`, `robots.txt`, and `sitemap.xml`.

## 2. Deploy Free in 2 Minutes
- **Cloudflare Pages (Recommended — fastest Indian CDN):** Connect repo → Root directory `commercial/website` → Build command *(blank)* → Deploy.
- **Vercel / Netlify:** Drag-and-drop `commercial/website/` or link repo with output directory `commercial/website`.

## 3. Activate Google SEO Immediately After Going Live
1. Verify your domain in **Google Search Console** (`https://search.google.com/search-console`).
2. Submit `https://<your-domain>/sitemap.xml` and request indexing on `/` plus all 7 landing pages.
3. Validate Schema.org JSON-LD (`Organization`, `SoftwareApplication`, `Service`, `BreadcrumbList`, `FAQPage`) at `https://search.google.com/test/rich-results`.
4. Create a **Google Business Profile** in your home industrial city (e.g., Ahmedabad / Ankleshwar / Surat) linking to `/` and `/stqc-camera-compatibility.html` for local B2B discovery.
