# Md Affan Anwar: Portfolio

React, Vite, Three.js (React Three Fiber), GSAP ScrollTrigger, Framer Motion (preloader and transitions), Lucide.

## Run locally (Node 20.19+ or 22+)
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview

## Deploy on GitHub Pages
    npm run deploy     # builds and publishes dist/ to the gh-pages branch

Pages source in repository settings: Deploy from a branch, gh-pages.

## Contact form
Messages are sent through Formspree (`formspree` in `src/data/content.js`).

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
