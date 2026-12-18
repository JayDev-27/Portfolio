<div align="center">

# Jatin Pandey · Portfolio

**A pixel-art portfolio with live GitHub data, a reactive dot grid and one very independent cat.**

[![Live site](https://img.shields.io/badge/Live-jatin--pandey--portfolio.vercel.app-e0263f?style=for-the-badge&labelColor=080606)](https://jatin-pandey-portfolio.vercel.app)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-ede7df?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=080606)](https://nextjs.org)
[![Tailwind 4](https://img.shields.io/badge/Tailwind-4-ede7df?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=080606)](https://tailwindcss.com)
[![Deployed on Vercel](https://img.shields.io/badge/Vercel-deployed-ede7df?style=for-the-badge&logo=vercel&logoColor=white&labelColor=080606)](https://vercel.com)

<a href="https://jatin-pandey-portfolio.vercel.app"><img src="docs/readme/hero.jpg" width="100%" alt="The portfolio hero: JATIN PANDEY in clickable pixel letters over a dot grid, with a pixel portrait and an intro"></a>

</div>

## ✦ What's inside

- **Pixel name you can poke.** Every letter is a grid of pixels that scatters when you click and settles back.
- **Selected work** with looping website demos that play as each card scrolls into view, filterable by category.
- **Live GitHub data**: contribution graph, stars, followers, latest push and a year-of-commits "river" with koi swimming in it.
- **Merged upstream**: pull requests merged into well-known projects (1k+ ★), such as rea, hermes-agent, three.js, awesome-mac, zulip, ty, corsair, kornia, awesome-cyber-skills, libcloud and ttt.
- **Pixel hall of fame**: every GitHub sponsor becomes a pixel portrait, refreshed instantly by a Sponsors webhook. The same list renders as an SVG for the profile README.
- **A pixel cat** that follows the cursor, sleeps, grooms, pounces and purrs.
- **Small touches**: a custom cursor, Jaipur clock, live view counter, LeetCode stats and a few easter eggs in *Off the clock*.

<table>
<tr>
<td width="50%"><img src="docs/readme/work.jpg" alt="Selected work grid with live website loops"></td>
<td width="50%"><img src="docs/readme/open-source.jpg" alt="Merged upstream pull requests with repo logos and star counts"></td>
</tr>
<tr>
<td width="50%"><img src="docs/readme/sponsors.jpg" alt="Pixel hall of fame with sponsor portraits and the contact section"></td>
<td width="50%" align="center"><img src="docs/readme/mobile.jpg" width="55%" alt="The portfolio on a phone"></td>
</tr>
</table>

## ⚙ Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, Cache Components with `"use cache"`) |
| UI | React 19, Tailwind CSS 4, Motion, Lenis smooth scroll |
| Data | GitHub GraphQL + REST, LeetCode, a saved GitHub snapshot as fallback |
| Hosting | Vercel, with Web Analytics; pushes to `main` deploy automatically |

## ▶ Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Without a token the site still works: GitHub sections fall back to the saved snapshot.

### Environment

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | Token with `read:user`, for live contributions, stars and sponsors |
| `SPONSORS_WEBHOOK_SECRET` | Secret shared with the GitHub Sponsors webhook |

Webhook URL: `https://<domain>/api/sponsors/webhook` (content type `application/json`, sponsorship events).

## ✎ Editing content

- **Profile, projects, journey, skills, sponsors**: `src/data/profile.ts`. Project cards take an `image`, an optional looping `video` (MP4 in `public/projects/`) and a `live` link.
- **Hidden sponsors**: add a login to `hiddenSponsors` in the same file to keep it off the site and the README image.
- **GitHub snapshot**: `src/data/github-snapshot.json` holds the commit river and merged upstream PRs, used whenever live calls fail. Refresh it before deploying:

```bash
node scripts/snapshot-github.mjs   # uses GITHUB_TOKEN or your `gh` login; the token is never saved
```

## ⚑ Main account under review

My main GitHub account, `satiricalguru`, is suspended pending review, so GitHub returns nothing for it. Until it's restored:

- `mainAccountSuspended` in `src/data/profile.ts` is `true`, so live data and repo links use this account, `JayDev-27`.
- `src/data/archive.ts` (with `archive-contributions.json`) keeps the main account's last known stars and merged upstream PRs.
- The activity section shows `JayDev-27`'s live numbers only.
- When the account is back, set `mainAccountSuspended = false`.

## ✉ Contact

[jatinjio1212@gmail.com](mailto:jatinjio1212@gmail.com) · [LinkedIn](https://www.linkedin.com/in/jatin-pandey-dev/) · [GitHub](https://github.com/JayDev-27)
