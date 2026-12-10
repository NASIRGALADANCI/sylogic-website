# SyLogic Media Assets

Place your local production media files in this `assets/` folder:

1. **`sylogic-logo.png`**
   - Your original SyLogic brand logo image.
   - The website automatically detects `assets/sylogic-logo.png` when present and seamlessly falls back to the built-in `assets/sylogic-logo.svg` circuit-infinity `'S'` vector logo if the PNG is not yet added.

2. **`LATEST TSARO AD 1210.mp4`**
   - The Tsaro Estate Access Control & Emergency SOS promotional video preview.
   - Referenced using the relative path `./assets/LATEST TSARO AD 1210.mp4` in both the App Portfolio showcase and the Tsaro interactive modal.
   - Keep the exact filename `LATEST TSARO AD 1210.mp4` (or update `TSARO_VIDEO_PATH` in `data.js` if you rename it).
