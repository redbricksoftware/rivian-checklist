# Privacy Policy — Rivian Delivery Checklist

**Effective Date:** December 28, 2026  
**Publisher:** RedBrick Software, Inc.  
**App Identifier:** `com.redbricksoftware.riviandelivery`

RedBrick Software, Inc. built **Rivian Delivery Checklist** as an offline-first, privacy-focused utility. Your inspection data belongs solely to you and stays strictly on your device.

## 1. No Data Collection or Tracking

Rivian Delivery Checklist does **not** collect, transmit, sell, rent, or share any personal data or usage information.

- **No accounts or sign-in** are required.
- **No analytics, telemetry, crash reporting, or advertising SDKs** are included.
- **No tracking** across apps or websites (`NSPrivacyTracking: false`).
- **No data collected** (`NSPrivacyCollectedDataTypes: []`).
- **Zero network requests** are made by the app to RedBrick Software or any cloud service.

## 2. On-Device Storage

All information you enter is saved strictly inside your device's private local storage (or `localStorage` in the web preview) and survives app closes and device restarts:

- Checklist statuses (`Not Checked`, `Passed`, `Issue Found`) and inspection notes
- Optional vehicle details (VIN, delivery date, delivery location/address, and model/trim)
- Optional inspection photos attached to checklist steps
- Light/dark display theme preference

On Android, cloud backup is explicitly disabled (`allowBackup: false`) so your data stays on-device.

## 3. Optional Device Permissions

Permissions are only requested when you explicitly choose to use an optional feature:

- **Camera (`NSCameraUsageDescription` / `CAMERA`):** Used only when you tap **Take Photo** on a checklist item to capture a local inspection photo.
- **Photo Library (`NSPhotoLibraryUsageDescription` / `NSPhotoLibraryAddUsageDescription`):** Used only when you tap **Choose Photo** to attach an existing photo to a checklist item, or when you choose to save an exported report/photo to your library.

Photos captured or selected in the app are copied into private local app storage and are never uploaded to any server.

## 4. User-Initiated Sharing & External Links

- **PDF & Text Export:** When you tap **Export Issues PDF & Share** or **Share Text Summary**, the report is generated entirely on your device and handed to your operating system's native Share Sheet. Where you choose to send or save it (e.g., Messages, Mail, AirDrop, Files) is controlled solely by you.
- **External Links:** The app contains optional links that open outside the app in your browser or native apps—specifically Apple/Google Maps (for an entered delivery address), Dominic Wilkerson's YouTube video guide, and this project's GitHub repository. Those third-party services are governed by their own privacy policies.

## 5. Data Retention & Deletion

Because all data is stored locally on your device, you have full control over it at all times:

- Delete individual inspection photos from any checklist item detail view.
- Erase all checkmarks, notes, vehicle details, and local inspection photos at any time via **Settings → Reset Checklist & Delete Local Photos**.
- Uninstalling the app permanently removes all locally stored app data and photos from your device.

## 6. Children's Privacy

Rivian Delivery Checklist does not collect personal information from anyone, including children under 13.

## 7. Changes to This Policy

If this Privacy Policy changes in a future version of the app, the updated policy and effective date will be posted at this location in the repository.

## 8. Contact

If you have questions about this Privacy Policy, please open an issue on GitHub:  
https://github.com/redbricksoftware/rivian-checklist/issues

**RedBrick Software, Inc.**
