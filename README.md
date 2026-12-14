# Rigbuilder: 3D PC Building Simulator

Open-source, browser-first PC building game (Three.js) that also packages as an iOS app (Capacitor). About 570 parts, a compatibility engine, thermal and FPS estimates, a campaign with a shop, and saves. Benchmarks and temperatures are modeled estimates, not measurements.

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # output in dist/

## Deploy to GitHub Pages
1. Create a GitHub repo and push this folder to the `main` branch.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. Each push to `main` runs `.github/workflows/pages.yml` and publishes the site. The build uses relative paths, so it works under `https://<user>.github.io/<repo>/`.

## Build an iOS IPA
**Option A: GitHub Actions, no Mac needed.** Actions tab > "Build iOS IPA (unsigned)" > Run workflow (or push a tag such as `v1.0.0`). Download `Rigbuilder-unsigned.ipa` from the run's artifacts. An unsigned IPA must be signed before it installs: sideload it with AltStore or Sideloadly using a free Apple ID (re-signed every 7 days), or sign it with your own Apple Developer certificate.

**Option B: on a Mac with Xcode 15+.**
    npm install
    npm run ios:add     # once; creates the ios/ project
    npm run ios:open    # builds the web app, syncs, opens Xcode
In Xcode pick your team under Signing & Capabilities, choose a device, and press Run. For an IPA use Product > Archive > Distribute App. For the App Store you need a paid Apple Developer account and a unique bundle id (change `appId` in `capacitor.config.json`).

## Project layout
- `src/data.js`: hardware catalog, generated product lines, campaign orders
- `src/main.js`: compatibility engine, thermal and benchmark models, 3D scene and models, UI, save/load, campaign
- `src/style.css`: UI theme (dark and light)
- `capacitor.config.json`, `.github/workflows/`: iOS packaging and deployment

## Add or import parts
Add rows to `src/data.js`, or in the app open Saves > Import parts and paste JSON (see the hint there). Imported parts are stored in the browser.

## Graphics settings
The Quality button cycles Low (direct render), Medium (MSAA and bloom, default on phones) and High (adds ambient occlusion, default on desktop).

## Known limits
No per-part mesh files (parts are procedural), no first-party cable routing, and the data is not sourced from PCPartPicker (it has no public API).
