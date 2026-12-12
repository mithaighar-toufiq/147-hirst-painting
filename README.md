# #147 Hirst Painting (Beginner)

Generative spot painting in the style of Damien Hirst's dot paintings, drawn on a canvas.

## Features
- Controls: grid size (4x4 to 30x30), dot size, randomness (position jitter, size variation, missing dots), background
- 6 palette presets (Classic Spots, Ocean, Sunset, Forest, Mono Ink, Candy) with swatch preview
- Seeded randomness: the seed is shown, and the same seed + settings reproduce the same painting; neighbouring dots never share a color
- Regenerate button and Download PNG (900x900)

## How to run
Double-click `index.html`. Works offline.

## Tech
Single self-contained HTML file, HTML canvas + vanilla JavaScript.

## Honest limitations
- Inspired-by exercise, not affiliated with Damien Hirst; colors are hand-picked approximations.
- PNG export is fixed at 900x900; no custom palette editor (presets only).

Built by MITHAIGHAR TOUFIQ
