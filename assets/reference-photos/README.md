# Reference Vehicle Photos

Drop Rivian R2 reference photos into this directory using the item ID as the filename (recommended: compressed 1200px wide `.jpg` or `.webp` so the app stays lightweight and instant offline).

Then register each photo in [`src/data/referencePhotos.ts`](../../src/data/referencePhotos.ts):

```ts
'exterior-03': require('../../assets/reference-photos/exterior-03.jpg'),
```

Metro bundles these assets directly into the app so they always display offline with zero network calls.

## Section ID Prefixes

| Section | Prefix | Item IDs | Count |
| --- | --- | --- | --- |
| BEFORE ACCEPTING DELIVERY | `before` | `before-01` .. `before-04` | 4 |
| EXTERIOR | `exterior` | `exterior-01` .. `exterior-08` | 8 |
| WHEELS AND TIRES | `wheels` | `wheels-01` .. `wheels-06` | 6 |
| DOORS, SEALS, AND OPENINGS | `doors` | `doors-01` .. `doors-09` | 9 |
| FRUNK | `frunk` | `frunk-01` .. `frunk-08` | 8 |
| CAMERAS AND EXTERIOR LIGHTS | `cameras` | `cameras-01` .. `cameras-12` | 12 |
| INTERIOR | `interior` | `interior-01` .. `interior-12` | 12 |
| SEATS, DOORS, AND SAFETY | `seats` | `seats-01` .. `seats-08` | 8 |
| REAR CARGO AREA | `cargo` | `cargo-01` .. `cargo-08` | 8 |
| RIVIAN ACCESSORIES | `accessories` | `accessories-01` .. `accessories-03` | 3 |
| SOFTWARE AND CENTER DISPLAY | `software` | `software-01` .. `software-07` | 7 |
| AUTONOMY / DRIVER ASSISTANCE | `autonomy` | `autonomy-01` .. `autonomy-07` | 7 |
| NAVIGATION AND CHARGING | `navigation` | `navigation-01` .. `navigation-09` | 9 |
| MUSIC AND CONNECTIVITY | `music` | `music-01` .. `music-05` | 5 |
| KEYS AND DRIVERS | `keys` | `keys-01` .. `keys-05` | 5 |
| GEAR GUARD | `gear-guard` | `gear-guard-01` .. `gear-guard-05` | 5 |
| RESETS | `resets` | `resets-01` .. `resets-04` | 4 |
| RIVIAN APP | `app` | `app-01` .. `app-14` | 14 |
| IF YOU FIND A PROBLEM | `problem` | `problem-01` .. `problem-07` | 7 |

Total: **19 sections, 141 items**.
