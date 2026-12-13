# Faisal Kader's portfolio

A static version of the existing portfolio for GitHub Pages. Home, About, Research & projects, Experience, Contact, the portrait and the downloadable CV are included. Visitors do not need to sign in. Supabase and Vercel are not needed to serve this version.

The content and media were exported from the public portfolio during the migration on 12 December 2026. The original application is kept separately in the workspace.

## Edit the portfolio on GitHub

Read the **[step-by-step editing guide](PORTFOLIO_EDITING_GUIDE.md)** for direct editor links, replacing the CV and portrait, updating research images and videos, and recovering earlier text.

1. Open `content/portfolio.json` in this repository and choose the pencil icon.
2. Edit the text inside quotation marks. Preserve commas, brackets and quotation marks.
3. Commit the change to `main`.
4. The **Publish portfolio to GitHub Pages** workflow builds and publishes the update.

The file contains profile/contact details, projects, experience, education, skills, awards, community entries and languages. The detailed sapphire research overview, supervisor link, methods and image captions are in `content/research.json`. An invalid file fails the build instead of replacing the existing published site.

For a new portrait, replace `public/media/faisal-portrait.png`. For a new CV, replace `public/media/faisal-kader-cv.pdf`. Keep those filenames to avoid changing links. These are public website assets. Add new project images under `public/media/` and use `/media/filename.png` in the project's `image` field.

The former Supabase owner-login/editor is replaced by GitHub's authenticated file editing. Public visitors have no save or upload endpoint.

## Run or build locally

Use Node.js 24 and npm:

```powershell
npm.cmd ci
npm.cmd run validate
npm.cmd run check
npm.cmd run build
```

The complete static website is generated in `out/`. For a local development preview, run `npm.cmd run dev`.

## First publication

The intended profile-site repository is `faisalkader1150/faisalkader1150.github.io`, giving the website address `https://faisalkader1150.github.io/` after a successful Pages deployment.

Sign in using GitHub's own device/browser flow. Never put passwords or access tokens into this repository:

```powershell
gh auth login --hostname github.com --web --git-protocol https --scopes workflow
npm.cmd run deploy
```

The publishing helper refuses to overwrite an existing repository. It checks the authenticated account, creates a new public repository, pushes the reviewed source, enables GitHub Pages with GitHub Actions, and requests a deployment. Check the Actions tab for success and open all five website pages before replacing an old portfolio link.

If creating the repository manually, upload this source, open **Settings > Pages**, select **GitHub Actions**, then run the included workflow from **Actions**. Do not upload `node_modules`, `.next`, `out`, `.env` files or credentials.

For a project repository such as `portfolio`, the workflow automatically applies its `/portfolio` URL prefix to page links, media, fonts and generated assets.

## Scope

The current design includes an academic introduction and a detailed sapphire research case study. The original laser-processing illustration appears beside the thermal-model view and on the laser-research project card. The gallery opens with COMSOL, then Microscopy, then Raman. It includes a report visualisation and native COMSOL mesh, temperature, deposition, gradient, conductive heat-flux and conditional phase-response views. The supervisor's name links to the official university profile. Images from separate specimens and model cases are identified as qualitative views, not a matched comparison.

The COMSOL category includes a local pulse-heating animation and two interface stress animations: von Mises elastic stress and signed first principal elastic stress. The stress clips come from the separate bulk elastic reference calculation, not from the local pulse-heating temperature field. Each clip retains its own fixed colour range; colours should not be compared numerically between clips. The supplied native stress movies are converted to MP4 with exact margin crops, all original frames retained and slower playback. Numerical decorations and source metadata are excluded. The local thermal view uses adjusted display proportions. No source model is recomputed or changed. Video encoding is for viewing, not extracting numerical data.

Public image copies in `public/media/research/` use exact non-AI cropping and label removal. Numerical axes, peak labels, processing settings and metadata have been removed. Retained microscopy pixels and the coloured Raman trace are unchanged. Original documents, raw measurements and model files are excluded. Keep numeric values out of research captions, alt text and filenames as well as the images themselves.

An optional, separately labelled section retains the original website schematics for temperature, mesh and heat-flow concepts. These diagrams are illustrations, not exported results. Edit research interests in `profile.researchInterests`; the COMSOL project and skill entries are in the main portfolio content file.

This repository contains the public portfolio content and its referenced public media. It excludes database credentials, Supabase account access, the previous authentication system, private source backups and local work logs. The existing external contact/social links are preserved.
