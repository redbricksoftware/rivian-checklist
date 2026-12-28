# Rivian Delivery Checklist — Design Doc

- **App Name:** Rivian Delivery Checklist
- **Company:** RedBrick Software
- **Bundle ID / Package:** `com.redbricksoftware.riviandelivery`
- **Target Platforms:** iOS & Android (Expo SDK 52 / React Native + TypeScript) with Expo Web preview
- **Storage Policy:** Strictly local on-device persistence. Zero cloud sync, zero analytics, zero telemetry, zero remote network requests. Android `allowBackup: false`.

## Overview

An offline-first Rivian R2 delivery-day inspection companion containing the complete 19-section, 141-item checklist. Designed for outdoor sunlight legibility with Rivian forest green, warm stone, compass gold, and RedBrick terracotta accents, plus full light/dark theme support.

## Key Features

1. **Complete 19-Section / 141-Item Checklist:** Verbatim checklist organized into collapsible section cards with live `checked / total` counts, issue badges, search, and filters (`All`, `Remaining`, `Passed`, `Issues`, `Photos`).
2. **Dual Photo Support Per Step:**
   - **Reference Vehicle Photo Slot:** Bundled R2 photo slot mapped 1:1 by item ID in `src/data/referencePhotos.ts` so RedBrick Software can drop in reference photos later.
   - **Optional User Inspection Photos:** Take a photo or pick from the device photo library on any item; saved into permanent app document storage (`FileSystem.documentDirectory/rivian-delivery-checklist/photos/`), surviving app restarts and phone reboots.
3. **3-State Inspection Status & Notes:** Mark items as `Not Checked`, `Passed`, or `Issue Found`, with local text notes and Previous/Next step navigation.
4. **Delivery Info & Issues Summary:** Save VIN, delivery date, and vehicle configuration locally; review flagged issues in a grouped summary with copyable text for Rivian service requests; guarded **Reset Checklist** clears checks, notes, vehicle info, and local photos.
5. **Durable Local Storage:** Atomic JSON writes (`.tmp` write then move) with corrupt-file backup recovery. On web preview, persists locally in `localStorage`.

## RedBrick Software Branding

No standalone RedBrick Software logo file was found in `~/dev`. This project includes a clean vector brick mark (`assets/redbrick-logo.svg` and `src/components/RedBrickLogo.tsx`) plus generated 1024×1024 icons (`assets/icon.png`, `assets/adaptive-icon.png`, `assets/splash-icon.png`) designed for easy drop-in replacement if an official logo file is supplied later.
