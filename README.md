# Lit Your Brand

Responsive static website built with plain HTML, CSS and JavaScript. There is no framework, server-side code or npm dependency. `index.html` in the repository root is the source entry point. A lightweight build script prepares the Cloudflare Pages output in `dist/`.

## Cloudflare Pages preparation (current)

This local review copy includes a build step for Cloudflare Pages Git integration. It keeps all original MP4s in the GitHub source but excludes them from the Pages output, because Pages limits each uploaded asset to 25 MiB. The built website points its existing video players to the separate public media host `https://media.lityourbrand.in`.

Before deploying, upload every original file in `assets/*.mp4` to the Cloudflare R2 bucket using the same `assets/<filename>` object paths, then connect `media.lityourbrand.in` as the bucket's custom domain. Cloudflare's currently published R2 free allowance includes 10 GB-month Standard storage and free Internet egress; usage above the free allowances can be billed. Do not continue through any paid-plan or billing enrollment step without approval.

Cloudflare Pages settings:

- Framework preset: **None / Other**
- Production branch: **main**
- Root directory: repository root (`/`)
- Build command: `npm run build:pages`
- Build output directory: `dist`
- Node version: `22` (`NODE_VERSION=22`)

This project has no npm dependencies. The build script uses Node.js built-in modules only. It creates `dist/`, preserves all image/poster assets and SEO files, verifies source MP4 references, rewrites video URLs, and excludes MP4 files from Pages assets. The GitHub source must contain `package.json` and `scripts/build-cloudflare.mjs` before connecting Git integration.

For apex domain `lityourbrand.in`, Cloudflare Pages requires the domain to use Cloudflare DNS/nameservers. Add both `lityourbrand.in` and `www.lityourbrand.in` as Pages custom domains after project creation. Preserve existing Hostinger Reach DKIM, SPF and DMARC records when the DNS zone is moved. Exact Cloudflare-assigned nameservers are shown in the Cloudflare account after onboarding; do not guess them.

The existing `.github/workflows/pages.yml` is intentionally retained as a rollback option. It runs only when `main` is pushed; a migration branch will not run that production workflow. Do not merge to `main` until the Cloudflare setup is approved.

## Previous Vercel notes

The remaining Vercel instructions below are retained for reference from the earlier hosting plan. They are not the current deployment configuration.

## Local preview

Open `index.html` directly, or serve this directory with any local static HTTP server. For example, from this folder:

```powershell
python -m http.server 4173
```

Then open <http://127.0.0.1:4173/>.

## Vercel project settings

Import the existing repository `chitranshsaxena027-bit/lit-your-brand-site` from the Vercel dashboard. Select the `main` production branch and set:

- Framework Preset: **Other**
- Root Directory: repository root (`.`)
- Build Command: leave blank (no build is required)
- Output Directory: `.` (the repository root)
- Install Command: leave blank (there are no dependencies)

Vercel's current generic DNS values are shown below for planning. After both domains have been added to the Vercel project, follow the exact project-specific records shown in Vercel's Domains settings; Vercel may instead request a TXT ownership record or a different target.

| Host in Hostinger | Type | Typical value |
| --- | --- | --- |
| `@` | `A` | `76.76.21.21` |
| `www` | `CNAME` | `cname.vercel-dns-0.com` |

Set `lityourbrand.in` as the canonical/primary hostname and configure the other hostname to redirect to it in Vercel. Do not change nameservers. Keep existing MX/TXT records needed for email and domain verification. Replace conflicting website A/AAAA/CNAME records only after confirming Vercel's instructions for this project.

## Connect the domain in Vercel and Hostinger

1. Sign in to Vercel and import `chitranshsaxena027-bit/lit-your-brand-site` from GitHub. Confirm the settings above and deploy only when ready.
2. In the Vercel project, open **Settings → Domains**, add `lityourbrand.in` and `www.lityourbrand.in`, then choose the apex domain as primary. Note the precise records Vercel shows for each hostname.
3. In Hostinger, open **Domains → lityourbrand.in → DNS / Nameservers → DNS records**. Do not edit the nameserver settings.
4. Add/update the apex `A` and `www` `CNAME` records to match Vercel's displayed values. If Vercel asks for ownership verification, add its exact `TXT` record too. Do not use a zone reset or import/replace option; retain unrelated records, especially mail records.
5. Wait for DNS propagation, then confirm both hostnames show **Valid Configuration** in Vercel. Vercel provisions and renews HTTPS certificates after DNS verification. Test `https://lityourbrand.in` and `https://www.lityourbrand.in` and confirm the secondary hostname redirects to the primary.

Hostinger's DNS record editor is available only where the domain's active DNS is managed there. If the nameservers point to another provider, make the record changes with that provider; do not change nameservers just to follow this guide.

## Safe GitHub update steps

The GitHub repository already exists and contains the current site. This local preparation folder has no Git commits or remote configured, so do not force-push it or use it to replace the repository history.

To prepare a reviewable update safely:

```powershell
git clone https://github.com/chitranshsaxena027-bit/lit-your-brand-site.git
cd lit-your-brand-site
git switch -c domain-vercel-prep
```

Copy only the intended, reviewed changes into this clone. Compare them before staging:

```powershell
git status --short
git diff --check
git diff
```

Then commit and push the review branch, not `main`:

```powershell
git add index.html README.md .gitignore robots.txt sitemap.xml
git commit -m "Prepare custom domain metadata and Vercel deployment"
git push -u origin domain-vercel-prep
```

Review the resulting pull request before merging. The repository currently contains a GitHub Pages workflow that deploys on pushes to `main`, so merging to `main` will also publish to GitHub Pages. The workflow has been left untouched; Vercel and DNS setup are not performed by this local preparation.

## SEO and security

- Canonical URL, Open Graph URL/image, Twitter image, and Organization schema use `https://lityourbrand.in/`.
- `robots.txt` allows indexing and references `sitemap.xml`; the sitemap lists the single-page homepage.
- There are no server-side endpoints or environment variables in this static site. The WhatsApp contact number and link are intentionally public. Do not place API keys or private tokens in HTML, CSS, or browser JavaScript.
- `capture.html` and `video-qa.html` are local QA utilities and are ignored by Git.

## Media and hosting limits

Video files are served as supplied, with portfolio clips loading on click. Current media files are each below 50 MB; GitHub and Vercel file-size limits should be checked against their current documentation before uploading. Video playback consumes bandwidth per view, so review the host's usage limits after launch.

Vercel's free Hobby plan is restricted to personal, non-commercial use. This website promotes a video-editing business, so use Vercel only if the account/project is eligible under its current terms; Vercel Pro is paid. No plan was purchased as part of this preparation.
