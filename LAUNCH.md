# Launch steps

Goal: replace the current live site at https://www.preciousokoro.site with this version, without losing the domain, the old links, or the contact form. Follow CLAUDE.md throughout. Work in this order.

## 1. Check it locally
- Run the site and give Precious the localhost link.
- Confirm all 28 pages load, with no broken images, links, or redirects.
- Fix anything broken and say what changed. Don't redesign pages or rewrite copy.

## 2. Find the current live site
- Find the Vercel project that serves preciousokoro.site, and whether it deploys from a GitHub repo or straight from the command line. Precious isn't sure where its source files are. If a Vercel or GitHub login is needed, tell her exactly what to do.
- Look for anything the live site has that this folder doesn't, such as analytics, verification tags, environment variables, or extra pages. List what you find and ask what to keep.
- Write down which deployment is live now, so there is a way back.

## 3. Make a preview
- If the project uses a GitHub repo, put this version on a new branch. Never overwrite the main branch or delete the old files without asking.
- If it doesn't, link this folder to the same Vercel project and deploy a preview. Don't create a second project, and don't use --prod.
- Before deploying, check that the Vercel project settings don't clash with vercel.json. The site is served from the public folder with no build step.
- Send Precious the preview link.

## 4. Test the preview
- Check every page at phone and desktop width, in dark and light mode. The site opens in dark mode.
- Try the Payr, BrightNest, and Voxra prototypes, and the embedded BrightNest agent.
- Check that these old addresses land on the right new page: /moniger, /fasttrackux, /brightnest, /payr-case-study, /voxra, /beacon, /northwatch, /features, /content-practice, and /samples/stripe-vs-adyen.
- Don't submit the contact form or the mentorship form. They send real messages. Precious will test them.
- Give a short list of what passed and what didn't.

## 5. Stop and wait
- Don't go live until Precious says "go live".

## 6. After "go live"
- Deploy to production on the same project and domain.
- Repeat step 4 on https://www.preciousokoro.site, and check /sitemap.xml.
- Explain how to go back to the old version in one step if something is wrong.
- Remind Precious to submit the new sitemap in Google Search Console.
