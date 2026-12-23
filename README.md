# Md Affan Anwar: Portfolio

React, Vite, Three.js (React Three Fiber), GSAP ScrollTrigger, Framer Motion, Lucide.

## Run locally (Node 20.19+ or 22+)
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview

## Deploy on GitHub Pages
1. Create a new public GitHub repository, for example `portfolio`.
2. In this folder:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/affan-anwar/portfolio.git
       git push -u origin main

3. Repository Settings > Pages > Source: **GitHub Actions**.
4. Open the Actions tab and wait for the green tick (re-run it if it started before step 3).
5. Live URL: https://affan-anwar.github.io/portfolio/

## Add your own work
Put files in `public/creatives/` or `public/videos/`, then list them in `src/data/content.js`
(`myDesigns`, `myVideos`).

## Folders
    src/components  src/sections  src/data  src/styles
    public/images  public/projects  public/creatives  public/banners  public/videos
    scripts         (regenerates the concept creatives and showreel)

## What is AI-assisted
The concept creatives and the showreel were generated with AI assistance and are labelled on the site.
The HTML5 banner sets in public/banners/ are my own supplied work.
