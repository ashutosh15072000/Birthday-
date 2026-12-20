# Happy Birthday Lavanya ❤️

An interactive romantic birthday keepsake built with React, Vite, and Tailwind CSS.

- **Secret Lock Code**: `2112`
- **Features**: Crimson polaroid lock screen, cloud-and-bow confetti hero, 5-candle chocolate strawberry cake, 20-photo Polaroid stack, burgundy vinyl music player, 20-page hardcover album (`Ashutosh & Lavanya`), wax-sealed birthday letter, sticky notes wall, and glowing heart finale.

## Adding Your Photos (Automatically Bundled on Vercel & GitHub Pages)

Drop your `.jpg`, `.jpeg`, `.png`, or `.webp` photos directly into these folders before pushing to GitHub:

- `src/assets/images/polaroids/` — up to **20 photos** for **Moments With You** (name them `01.jpg`–`20.jpg` to control the order)
- `src/assets/images/album/` — up to **20 photos** for **Our Little Album** (name them `01.jpg`–`20.jpg` to control the order)
- `src/assets/images/lock/` — **1 favorite photo** for the Lock Screen Polaroid & vinyl disc center

## Deploy to Vercel (using GitHub)

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with your **GitHub account**, and click **Add New → Project**.
3. Import your repository (Vercel will automatically detect **Vite** using `vercel.json`).
4. Click **Deploy** — your site will go live automatically on every push to `main`.

## Deploy to GitHub Pages (`github.io`)

1. Push this project to a GitHub repository on the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. GitHub will automatically run `.github/workflows/deploy.yml` and publish your site at `https://<your-username>.github.io/<repo-name>/` (or `https://<your-username>.github.io/` if the repo is named `<your-username>.github.io`).

## Local Development

```bash
npm install
npm run dev
```

To build the static site manually into `dist/`:

```bash
npm run build
```
