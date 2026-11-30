# satiricalguru — portfolio v2

Pixel-art portfolio for Jatin Pandey. Next.js 16 (Cache Components), Tailwind 4, Motion, Lenis.

- Interactive pixel name, a photo that sharpens around the cursor, a reactive dot grid, a custom cursor
- An original pixel cat that follows you, sleeps, grooms, pounces and purrs
- Live GitHub data: contributions, stars, merged upstream PRs, a year-of-commits river with koi
- LeetCode stats
- GitHub Sponsors wall in pixel art, refreshed instantly by webhook

## Main account suspended (Nov 2026)

The main GitHub account (`satiricalguru`) is suspended pending review, so GitHub returns nothing for it. Until it is restored:

- `mainAccountSuspended` in `src/data/profile.ts` is `true`: live data and repo links use the backup account `JayDev-27`, and a "GitHub · backup" link is shown.
- `src/data/archive.ts` (+ `archive-contributions.json`) holds the main account's last known stats, stars, contribution calendar and merged upstream PRs; the site adds the backup account's live numbers on top.
- When the main account is back, set `mainAccountSuspended = false`.
- The activity section (contribution graph, repos, stars, followers) shows the backup account's live numbers only. Merged upstream PRs and project stars keep the archive.

## GitHub snapshot

`src/data/github-snapshot.json` holds the backup account's river and merged upstream PRs. The site falls back to it whenever live GitHub calls fail (no `GITHUB_TOKEN`, a revoked token, or rate limits), so those sections never go blank. Refresh it before deploying:

```bash
node scripts/snapshot-github.mjs   # uses GITHUB_TOKEN or your `gh` login; the token is never saved
```

## Env

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | Fine-grained or classic token with `read:user` (sponsors, contributions) |
| `SPONSORS_WEBHOOK_SECRET` | Secret shared with the GitHub Sponsors webhook |

Webhook URL: `https://<domain>/api/sponsors/webhook` (content type `application/json`, sponsorship events).

Pixel avatar: drop the image at `public/img/avatar.png`; the portrait falls back to `public/img/me.jpg`.
