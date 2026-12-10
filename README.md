# Portfolio website

Static site: `index.html` + `styles.css` + `main.js`, with all text in **`content.js`**. There are no libraries or build step, so it opens straight from disk.

## Edit
- **Text, services, prices, projects:** `content.js`.
- **Profile links:** fill in the empty Upwork / Fiverr / Topmate URLs in `person.links` once those profiles are live. Empty links are hidden.
- **Code links:** each demo card's `codeUrl` points to its public repo on github.com/cybertron1408 (filled in on 10 Dec 2026).
- **Video and creative services:** set `config.showCreativeServices` to `true` only once real samples exist. This switches on the creative service cards and the video, Shorts, podcast and thumbnail portfolio filters.

## Publish (free options, all need your login)
1. **GitHub Pages:** create a repo such as `freelance`, upload these files, then go to Settings → Pages → Deploy from branch `main` / root. The site will be at `https://cybertron1408.github.io/freelance/`. You already host `cybertron1408.github.io/Portfolio`, so you could also replace that.
2. **Netlify Drop:** drag this folder onto app.netlify.com/drop.

## Privacy
The site shows your email (from your resume) but not your phone number. The contact form stores nothing; it opens the visitor's email app.
