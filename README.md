<p align="center">
  <img src="assets/icon.png" alt="Rivian Delivery Checklist by RedBrick Software" width="84" />
</p>

<h1 align="center">Rivian Delivery Checklist</h1>

<p align="center">
  Offline-first delivery inspection app by <strong>RedBrick Software</strong> for <strong>Rivian R2, R1S &amp; R1T</strong> owners — strictly on-device with zero accounts, analytics, or cloud sync.
</p>

<p align="center">
  <a href="https://github.com/redbricksoftware/rivian-checklist/blob/main/package.json"><img src="https://img.shields.io/github/package-json/v/redbricksoftware/rivian-checklist?color=0ea5e9&label=version" alt="Version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/redbricksoftware/rivian-checklist?color=22c55e" alt="License" /></a>
  <img src="https://img.shields.io/badge/Platforms-iOS%20%7C%20Android%20%7C%20Web-0d9488" alt="Platforms iOS Android Web" />
  <img src="https://img.shields.io/badge/Storage-On--Device%20Only-1E4D3B" alt="On-Device Only" />
  <a href="https://github.com/sponsors/redbricksoftware"><img src="https://img.shields.io/badge/Sponsor-GitHub%20Sponsors-ea4aaa?logo=githubsponsors&logoColor=white" alt="Sponsor RedBrick Software" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white" alt="Expo SDK 58" />
  <img src="https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black" alt="React Native 0.88" />
  <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white" alt="Vitest" />
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#credits">Credits</a> ·
  <a href="#privacy--local-storage">Privacy</a> ·
  <a href="./PRIVACY.md">Privacy Policy</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#eas-build--apple-testflight">TestFlight &amp; EAS</a> ·
  <a href="#license">License</a>
</p>

All checkmarks, notes, vehicle details, and inspection photos stay **strictly on the device**—surviving app closes and phone restarts—with zero accounts, zero analytics, and zero cloud sync.

## Features

- **Complete 19-section, 141-item R2 delivery checklist** with collapsible sections, live progress counters, and filters (`All`, `Remaining`, `Passed`, `Issues`, `Photos`).
- **3-state inspection tracking** per step (`Not Checked`, `Passed`, `Issue Found`) with local notes and **Previous / Next Step** navigation.
- **Dual photo support:**
  - **Built-in R2 reference photo slots** mapped 1:1 by item ID so guide photos can be bundled right into the app for offline use.
  - **Optional user inspection photos** captured with the camera or picked from the library and saved into permanent private app storage.
- **Export Flagged Issues to PDF & Share:** Generates a clean, local-only PDF report containing only flagged issues (VIN, delivery date, configuration, notes, and embedded inspection photo thumbnails) and opens the native iOS/Android Share Sheet (Messages, Mail, AirDrop, Files, etc.), or Save-as-PDF printing on web.
- **Delivery Info & Reset:** Save optional VIN, delivery date, and vehicle configuration locally, plus a guarded **Reset Checklist & Delete Local Photos** option.
- **Outdoor-ready Light & Dark themes** styled in Rivian Forest Green, warm stone, Compass Gold, and RedBrick crimson.

## Credits

A big thanks to **Dominic Wilkerson** for the Rivian R2 delivery checklist and content.

- Watch the video guide: [https://www.youtube.com/watch?v=uBdKOxAVSII](https://www.youtube.com/watch?v=uBdKOxAVSII)

## Privacy & Local Storage

See the full [Privacy Policy](./PRIVACY.md) for App Store details.

- **On iOS & Android:** State is saved via atomic write-and-move JSON (`FileSystem.documentDirectory/rivian-delivery-checklist/checklist-state.json`) with corrupt-file backup recovery. Inspection photos are copied into `photos/<item-id>/<photo-id>.jpg` inside private app storage.
- **Android Cloud Backup Disabled:** `expo.android.allowBackup` is set to `false` in `app.json`.
- **iOS Privacy Manifest:** Declares `NSPrivacyTracking: false` and `NSPrivacyCollectedDataTypes: []`.
- **Zero Network Requests:** Unit tests enforce that `src/` contains no `fetch`, `axios`, `XMLHttpRequest`, or cloud SDK references.
- **On Web Preview:** Persists locally in `localStorage`.

## Quick Start

```bash
npm install

# Run in browser (Expo Web)
npm run web

# Run on iOS Simulator (macOS + Xcode)
npm run ios

# Run on Android Emulator / Device (Android SDK)
npm run android
```

### Verification

```bash
npm run typecheck   # tsc --noEmit
npm test            # vitest run
```

## Adding R2 Reference Photos

Drop compressed `.jpg` or `.png` images into `assets/reference-photos/<item-id>.jpg` and register them in [`src/data/referencePhotos.ts`](src/data/referencePhotos.ts):

```ts
'exterior-03': require('../../assets/reference-photos/exterior-03.jpg'),
```

See [`assets/reference-photos/README.md`](assets/reference-photos/README.md) for the complete table of section prefixes and all 141 item IDs.

## Regenerating App Icons

App icons (`assets/icon.png`, `assets/adaptive-icon.png`, and `assets/splash-icon.png`) are generated programmatically with the Rivian headlight bar and "Check List" artwork:

```bash
npm run generate:assets   # macOS (uses Swift + CoreGraphics)
```

## EAS Build & Apple TestFlight

The repo is pre-configured with `ITSAppUsesNonExemptEncryption: false`, `privacyManifests`, remote versioning, and auto-incrementing production builds in `eas.json` and `app.json`:

```bash
eas login && eas init
npm run build:ios:testflight
```

To re-submit the latest existing iOS build to TestFlight:

```bash
npm run submit:ios
```

## App Metadata

| Field | Value |
| --- | --- |
| Display Name | `Rivian Delivery Checklist` |
| Bundle ID / Package | `com.redbricksoftware.riviandelivery` |
| Stack | Expo SDK 58, React Native 0.88, React 19, TypeScript 6 |
| Repository | `https://github.com/redbricksoftware/rivian-checklist` |

## License

[MIT](./LICENSE)
