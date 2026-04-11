# DVD Bounce

A small React app that recreates the classic bouncing DVD logo screensaver. The logo moves around the viewport, bounces off the window edges, and switches to a new vibrant color on every collision.

## Features

- Bouncing DVD logo animation
- Random vibrant color on each wall hit
- SVG logo rendering through a CSS mask for crisp scaling
- Dark full-screen background
- App title, manifest name, and favicon set to DVD Bounce

## Tech Stack

- React 18
- Create React App
- JavaScript
- CSS-in-JS styles inside the bouncing logo component

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## Build

Create a production build:

```bash
npm run build
```

The optimized output is generated in the `build` folder.

## Deploy

This project is configured for GitHub Pages with:

```json
"homepage": "https://uselessfun.github.io/dvd-bounce"
```

Deploy with:

```bash
npm run deploy
```

## Project Structure

```text
public/
  dvd-logo.svg       DVD logo used for the animation and favicon
  index.html         App shell and page metadata
  manifest.json      Installable app metadata

src/
  components/
    BouncingDVD.js   Animation, collision, and color logic
  App.js             Full-screen app wrapper
  index.tsx          React entry point
```

## Notes

The bouncing logo uses `public/dvd-logo.svg` as a mask and paints it with a random HSL color. The color generator uses full saturation so each bounce stays bright and visible against the black background.
