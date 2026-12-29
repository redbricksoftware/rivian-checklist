<p align="center">
  <img src="assets/icon.png" alt="Rivian Delivery Checklist by RedBrick Software" width="84" />
</p>

# Rivian Delivery Checklist

An offline-first mobile app by **RedBrick Software** (`com.redbricksoftware.riviandelivery`) built with **Expo SDK 52 (React Native + TypeScript)** to walk through every step of a **Rivian R2** delivery inspection.

All checkmarks, notes, vehicle details, and inspection photos stay **strictly on the device**—surviving app closes and phone restarts—with zero accounts, zero analytics, and zero cloud sync.

## Features

- **Complete 19-section, 141-item R2 delivery checklist** with collapsible sections, live progress counters, search, and filters (`All`, `Remaining`, `Passed`, `Issues`, `Photos`).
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

App icons (`assets/icon.png`, `assets/adaptive-icon.png`, and `assets/splash-icon.png`) composite the Rivian headlight bar with `assets/redbrick-r-logo.png`:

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
