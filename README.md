# FLOW company website

A single-page React and JavaScript introduction to FLOW Vision, built with Vite and Tailwind CSS. The site uses section anchors and static assets. Contact opens the visitor’s email client.

## Run locally

Use Node.js 22.12 or later. From the directory containing this README, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To review the production build, run:

```sh
npm run build
npm run preview
```

## Edit the site

Edit `src/data/siteContent.js` for company copy, navigation, contact details, industry interest, use cases and media paths.

For images and videos, add only files selected for public presentation to `public/media/` and reference them as `/media/filename.ext`. Files in `public/` are published verbatim. Keep the project separate from the internal FLOW Vision repository. Update the page title and search description in `index.html` when changing the positioning.

The hero plays a 12-second simulation of two workers loading cartons onto a conveyor that carries them across a counting line. Its video and poster are in `public/media/counting-demo.mp4` and `public/media/counting-demo.jpg`.

## Deploy on Vercel

The Vercel project is named `flow-company`. To publish from this directory with access to the owning Vercel team:

```sh
npx vercel login
npx vercel link --project flow-company
npx vercel --prod
```

Choose the team that owns the project during linking. Open the production alias printed by the CLI after deployment.

For Git-based builds, push this website directory to a repository and connect it in the Vercel project's Settings → Git. If creating a separate Vercel project, use Add New → Project and import the repository. Select the directory containing this package.json as the Root Directory. Choose the Vite framework preset, npm ci for installation, npm run build for the Build Command, and dist for the Output Directory. Deploy with no environment variables. Anchor navigation works directly on the static index. The build settings are also recorded in vercel.json.
