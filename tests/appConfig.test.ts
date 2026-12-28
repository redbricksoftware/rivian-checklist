import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('app.json configuration', () => {
  const appJson = JSON.parse(readFileSync(join(process.cwd(), 'app.json'), 'utf8'));
  const expo = appJson.expo;

  it('uses the requested RedBrick Software identifier and app name', () => {
    expect(expo.name).toBe('Rivian Delivery Checklist');
    expect(expo.ios.bundleIdentifier).toBe('com.redbricksoftware.riviandelivery');
    expect(expo.android.package).toBe('com.redbricksoftware.riviandelivery');
  });

  it('disables Android cloud backup to stay strictly on-device', () => {
    expect(expo.android.allowBackup).toBe(false);
  });

  it('declares camera and photo library usage descriptions for optional step photos', () => {
    expect(expo.ios.infoPlist.NSCameraUsageDescription).toBeTruthy();
    expect(expo.ios.infoPlist.NSPhotoLibraryUsageDescription).toBeTruthy();
    expect(expo.android.permissions).toContain('android.permission.CAMERA');
  });
});
