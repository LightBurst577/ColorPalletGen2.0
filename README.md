https://lightburst577.github.io/ColorPalletGen2.0/

## About this project

- learn API from Scrimba Course
- Inspired by learning projects and API practice workflows.
- Palette data powered by The Color API.

Happy Coding!

# Color Palette Generator (Chrome Extension)

A lightweight Chrome extension that generates color palettes from a selected base color.
It uses The Color API to return harmony-based schemes (monochrome, analogic, complement, triad, etc.) and lets you copy any hex value with one click.

https://github.com/user-attachments/assets/e5c737c3-5bea-4e7d-a26c-844cef95ec82

## Features

- Generate a 6-color palette from a chosen base color
- Harmony modes:
  - Monochrome
  - Monochrome dark
  - Monochrome light
  - Analogic
  - Complement
  - Analogic complement
  - Triad
  - Quad
- Custom color picker modal with:
  - Hue bar
  - Brightness slider + reset
  - HEX input
  - RGB inputs
- EyeDropper support (pick a color from screen)
- Click any swatch/hex to copy value to clipboard
- Visual copy feedback (small notification + flash)

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- Chrome Extension Manifest V3
- The Color API: https://www.thecolorapi.com/

## Project Structure

- index.html: popup UI markup
- index.css: popup and modal styling
- index.js: picker logic, API calls, render, copy interactions
- manifest.json: Chrome extension configuration (MV3)

## Installation (Load Unpacked)

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** (top-right).
4. Click **Load unpacked**.
5. Select this project folder.
6. Pin and open the extension from the toolbar.

## How To Use

1. Open the extension popup.
2. Click the color square to open the custom picker.
3. Choose a color with hue/brightness, HEX/RGB inputs, or **Pick from Screen**.
4. Select a harmony mode from the dropdown.
5. Click **Get color scheme**.
6. Click any color swatch or hex value to copy it.

## Browser Support Notes

- The EyeDropper API is only available in supported Chromium-based environments.
- If EyeDropper is unavailable, the extension shows a message and continues to work with manual color input.

## Known Limitations

- Requires internet access for palette generation (API call).
- Copy behavior currently uses a temporary textarea + `document.execCommand("copy")` fallback Because I dont have perms 😭.

## Version

Current extension version: `1.0.3`
