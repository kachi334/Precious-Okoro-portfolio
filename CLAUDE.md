# preciousokoro.site, the redesign

The new version of Precious Okoro's portfolio. Plain HTML, CSS, and one small script. No build step and no dependencies.

**Do not deploy until Precious says the design is final.** The current site is live at https://www.preciousokoro.site on Vercel.

## Run it
`npm run dev`, then open http://localhost:4321. Or double-click `Open my site.command`.

## Where things are
- `public/` is the whole site. Each page is `public/<address>/index.html`.
- `public/css/site.css` holds colors (as variables, light and dark), fonts, shared classes, and `.prose` for essays and editorial pieces.
- `public/js/site.js` runs the light and dark switch and the Payr, BrightNest, and Voxra prototypes. The comment at the top explains the `data-` attributes.
- `vercel.json` sends every old address to its new one. Keep these when deploying, because the old links are shared in many places.
- The header and footer are repeated in every page. Change them in all of them.

## Structure
- Menu: Work, Writing, About, Contact. Footer: CV, Speaking, Mentorship, Editorial, LinkedIn, Substack, Contra.
- Case studies: `/work/<name>`. Editorial pieces: `/work/editorial/<slug>`. Essays: `/writing/<slug>`.
- `/mentorship` sells the one-to-one mentorship. Its copy comes from Precious's "Mentorship Sales Page Copy" doc, in British spelling, so leave the wording alone. `public/js/mentorship.js` picks naira or dollar prices by time zone and carries the chosen level into the form.
- A new page also goes in `public/sitemap.xml`.

## Taxonomy
- Case study focus: Content systems, Agent behavior, Product copy.
- Case study status: Shipped, Live, Concept.
- Label pattern: project name, then what it is and its status. "Payr" over "AI savings agent, concept". No years.
- Essay topics: Trust, Agentic content design, The profession.
- Editorial formats: Comparison, Guide.
- Say "Contact", not "Work Together". Say "Speaking", not "Features". Voxra is a "communication control layer".

## Copy rules
No em dashes, ellipses, or parentheses. Oxford comma. No emoji. Headlines are statements. Links say what happens. Testimonials, essays, and the About and Editorial pages are quoted as written. Never rewrite them, even where they break the rules above.

## Dark mode
The site opens in dark mode. A visitor who switches to light keeps light.
Pitch black, with fine grain (`images/noise.webp`) and a soft glow in the brand colors at the top. It lives in `.page::before` and `.page::after` in `site.css`.

## Going live
1. Use the existing Vercel project so the domain and history stay. The live site is static and served from its project root. This one is served from `public/`, which `vercel.json` sets.
2. Deploy a preview first and share the link with Precious.
3. On the preview, check a few old addresses such as `/moniger`, `/payr-case-study`, `/features`, and `/samples/stripe-vs-adyen`.
4. The contact form posts to Formspree and sends a real message, even from localhost. The mentorship form does too.
