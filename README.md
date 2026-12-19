# Margins — Scroll Reveal Advertising Demo

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-live-D94E1F)](https://philipps777.github.io/Margin/)
[![Status](https://img.shields.io/badge/status-prototype-orange)](#)

**Margins** is an experimental editorial landing page used to explore scroll-based reveal effects for advertising placements. It combines article-style typography with a cinematic, fixed-background window that sits between sections of prose.

This repository is a **training and design prototype**, not a production advertising integration. It is intended for experimenting with layout, motion, responsive behavior, and campaign creative presentation.

## Live Demo

The project is published with GitHub Pages:

**https://philipps777.github.io/Margin/**

## Overview

The central advertising slot behaves like a window cut into the page:

- Article content scrolls normally above and below the placement.
- The creative remains fixed relative to the viewport.
- A reveal container masks the fixed media into an editorial-style window.
- Images transition sequentially with a configurable interval.
- The full placement area is clickable.
- A compact call-to-action provides an additional visual affordance.

The current prototype uses a La Jument lighthouse article as editorial context.

## Features

- Responsive fixed-background reveal window
- Sequential image carousel (`1.jpg` through `8.jpg`)
- Configurable slideshow interval
- Desktop and mobile creative configurations
- Lightweight `zoom` motion with scroll progress
- Reduced-motion support
- Mobile safe-area handling
- Reading-progress indicator
- Clickable advertising area
- Static, dependency-free implementation

## Project Structure

```text
.
├── index.html        # Page structure
├── styles.css        # Editorial layout, responsive styles, reveal slot
├── article.js        # Article content and reading-progress behavior
├── ads.js            # Campaign configuration, slideshow, and motion
├── README.md         # Project documentation
└── images/
    ├── 1.jpg
    ├── 2.jpg
    ├── ...
    └── 8.jpg
```

## Running Locally

The project has no build dependencies. Serve the directory with any static server.

For example, using Python:

```powershell
cd E:\Margins
python -m http.server 8765
```

Then open:

```text
http://127.0.0.1:8765
```

## Slideshow Configuration

Campaign settings are maintained in `ads.js`. The active prototype uses:

```javascript
slideshowInterval: 5000
```

The default interval is 5 seconds. Change the value to adjust the duration for each frame.

The desktop and mobile `frames` arrays define the playback order:

```javascript
frames: [
  "./images/1.jpg",
  "./images/2.jpg",
  "./images/3.jpg",
  "./images/4.jpg",
  "./images/5.jpg",
  "./images/6.jpg",
  "./images/7.jpg",
  "./images/8.jpg"
]
```

Add or remove entries to change the sequence. Keep desktop and mobile frame lists aligned unless the campaign intentionally uses different responsive artwork.

## Motion and Accessibility

The prototype supports campaign motion modes and honors `prefers-reduced-motion`. When reduced motion is requested, forced transforms are disabled so the placement remains usable without animation.

Mobile viewport sizing uses dynamic viewport height (`100dvh`) alongside fallback height values where appropriate. Safe-area handling is included for bottom labels and disclaimers.

## Deployment

The project is deployed from the `main` branch using GitHub Pages.

To publish updates:

```powershell
git add .
git commit -m "Update Margins prototype"
git push -u origin main
```

GitHub Pages will rebuild the site after the push.

## Scope and Disclaimer

This repository demonstrates presentation concepts only. It does not include a real ad-network SDK, consent framework, viewability measurement, fraud controls, or production campaign inventory.

Before using similar patterns commercially:

- comply with applicable advertising and disclosure requirements;
- ensure links and sponsored-content labels are clear;
- obtain permission for creative assets;
- test across target browsers and devices;
- integrate consent and privacy requirements;
- validate ad-network and SDK constraints.
