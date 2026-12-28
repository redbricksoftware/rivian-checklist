import type { ImageSourcePropType } from 'react-native';

/**
 * Drop-in manifest for bundled Rivian R2 reference photos.
 *
 * To add a photo for any checklist item:
 * 1. Place the image file in `assets/reference-photos/<item-id>.jpg` (or .png)
 * 2. Replace `null` below with `require('../../assets/reference-photos/<item-id>.jpg')`
 *
 * Example:
 *   'exterior-03': require('../../assets/reference-photos/exterior-03.jpg'),
 */
export const REFERENCE_PHOTOS: Record<string, ImageSourcePropType | null> = {
  // BEFORE ACCEPTING DELIVERY
  'before-01': null,
  'before-02': null,
  'before-03': null,
  'before-04': null,

  // EXTERIOR
  'exterior-01': null,
  'exterior-02': null,
  'exterior-03': null,
  'exterior-04': null,
  'exterior-05': null,
  'exterior-06': null,
  'exterior-07': null,
  'exterior-08': null,

  // WHEELS AND TIRES
  'wheels-01': null,
  'wheels-02': null,
  'wheels-03': null,
  'wheels-04': null,
  'wheels-05': null,
  'wheels-06': null,

  // DOORS, SEALS, AND OPENINGS
  'doors-01': null,
  'doors-02': null,
  'doors-03': null,
  'doors-04': null,
  'doors-05': null,
  'doors-06': null,
  'doors-07': null,
  'doors-08': null,
  'doors-09': null,

  // FRUNK
  'frunk-01': null,
  'frunk-02': null,
  'frunk-03': null,
  'frunk-04': null,
  'frunk-05': null,
  'frunk-06': null,
  'frunk-07': null,
  'frunk-08': null,

  // CAMERAS AND EXTERIOR LIGHTS
  'cameras-01': null,
  'cameras-02': null,
  'cameras-03': null,
  'cameras-04': null,
  'cameras-05': null,
  'cameras-06': null,
  'cameras-07': null,
  'cameras-08': null,
  'cameras-09': null,
  'cameras-10': null,
  'cameras-11': null,
  'cameras-12': null,

  // INTERIOR
  'interior-01': null,
  'interior-02': null,
  'interior-03': null,
  'interior-04': null,
  'interior-05': null,
  'interior-06': null,
  'interior-07': null,
  'interior-08': null,
  'interior-09': null,
  'interior-10': null,
  'interior-11': null,
  'interior-12': null,

  // SEATS, DOORS, AND SAFETY
  'seats-01': null,
  'seats-02': null,
  'seats-03': null,
  'seats-04': null,
  'seats-05': null,
  'seats-06': null,
  'seats-07': null,
  'seats-08': null,

  // REAR CARGO AREA
  'cargo-01': null,
  'cargo-02': null,
  'cargo-03': null,
  'cargo-04': null,
  'cargo-05': null,
  'cargo-06': null,
  'cargo-07': null,
  'cargo-08': null,

  // RIVIAN ACCESSORIES
  'accessories-01': null,
  'accessories-02': null,
  'accessories-03': null,

  // SOFTWARE AND CENTER DISPLAY
  'software-01': null,
  'software-02': null,
  'software-03': null,
  'software-04': null,
  'software-05': null,
  'software-06': null,
  'software-07': null,

  // AUTONOMY / DRIVER ASSISTANCE
  'autonomy-01': null,
  'autonomy-02': null,
  'autonomy-03': null,
  'autonomy-04': null,
  'autonomy-05': null,
  'autonomy-06': null,
  'autonomy-07': null,

  // NAVIGATION AND CHARGING
  'navigation-01': null,
  'navigation-02': null,
  'navigation-03': null,
  'navigation-04': null,
  'navigation-05': null,
  'navigation-06': null,
  'navigation-07': null,
  'navigation-08': null,
  'navigation-09': null,

  // MUSIC AND CONNECTIVITY
  'music-01': null,
  'music-02': null,
  'music-03': null,
  'music-04': null,
  'music-05': null,

  // KEYS AND DRIVERS
  'keys-01': null,
  'keys-02': null,
  'keys-03': null,
  'keys-04': null,
  'keys-05': null,

  // GEAR GUARD
  'gear-guard-01': null,
  'gear-guard-02': null,
  'gear-guard-03': null,
  'gear-guard-04': null,
  'gear-guard-05': null,

  // RESETS
  'resets-01': null,
  'resets-02': null,
  'resets-03': null,
  'resets-04': null,

  // RIVIAN APP
  'app-01': null,
  'app-02': null,
  'app-03': null,
  'app-04': null,
  'app-05': null,
  'app-06': null,
  'app-07': null,
  'app-08': null,
  'app-09': null,
  'app-10': null,
  'app-11': null,
  'app-12': null,
  'app-13': null,
  'app-14': null,

  // IF YOU FIND A PROBLEM
  'problem-01': null,
  'problem-02': null,
  'problem-03': null,
  'problem-04': null,
  'problem-05': null,
  'problem-06': null,
  'problem-07': null
};

export function getReferencePhoto(itemId: string): ImageSourcePropType | null {
  return REFERENCE_PHOTOS[itemId] ?? null;
}
