import type { ChecklistItem, ChecklistSection } from '../types';

export const CHECKLIST_SECTIONS: ChecklistSection[] = [
  {
    id: 'before',
    title: 'BEFORE ACCEPTING DELIVERY',
    icon: 'clipboard-check',
    items: [
      {
        id: 'before-01',
        sectionId: 'before',
        title: 'Confirm the VIN matches your paperwork',
        referenceHint: 'Windshield corner VIN plate, door jamb sticker & delivery paperwork'
      },
      {
        id: 'before-02',
        sectionId: 'before',
        title: 'Make sure you received your key cards and key fob if included',
        referenceHint: 'Included key cards and optional key fob laid side by side'
      },
      {
        id: 'before-03',
        sectionId: 'before',
        title: 'Confirm the vehicle transfers into your Rivian app',
        referenceHint: 'Rivian app home screen showing your R2 connected'
      },
      {
        id: 'before-04',
        sectionId: 'before',
        title: 'Make sure phone-as-a-key is working',
        referenceHint: 'Phone key active indicator and walk-up unlock confirmation'
      }
    ]
  },
  {
    id: 'exterior',
    title: 'EXTERIOR',
    icon: 'car',
    items: [
      {
        id: 'exterior-01',
        sectionId: 'exterior',
        title: 'Walk around the entire vehicle',
        referenceHint: 'Full 3/4 exterior view showing overall R2 inspection angles'
      },
      {
        id: 'exterior-02',
        sectionId: 'exterior',
        title: 'Check for dents, scratches, chips, or paint damage',
        referenceHint: 'Close-up paint reflection check along body panels and bumpers'
      },
      {
        id: 'exterior-03',
        sectionId: 'exterior',
        title: 'Check panel alignment and panel gaps',
        referenceHint: 'Even seam spacing between hood, fenders, doors, and rear quarter'
      },
      {
        id: 'exterior-04',
        sectionId: 'exterior',
        title: 'Check that trim pieces are properly attached',
        referenceHint: 'Flush wheel arch cladding, rocker panels, and window trim'
      },
      {
        id: 'exterior-05',
        sectionId: 'exterior',
        title: 'Check PPF edges if installed',
        referenceHint: 'Paint protection film seams along hood edge, mirrors, and rockers'
      },
      {
        id: 'exterior-06',
        sectionId: 'exterior',
        title: 'Inspect the rear loading/tailgate area for damage',
        referenceHint: 'Rear bumper lip, loading sill, and tailgate edge alignment'
      },
      {
        id: 'exterior-07',
        sectionId: 'exterior',
        title: 'Look underneath for loose or hanging panels',
        referenceHint: 'Lower underbody aero shield fasteners and flat panels'
      },
      {
        id: 'exterior-08',
        sectionId: 'exterior',
        title: 'Look underneath for signs of leaks',
        referenceHint: 'Clean, dry ground and underbody tray beneath front and rear axles'
      }
    ]
  },
  {
    id: 'wheels',
    title: 'WHEELS AND TIRES',
    icon: 'circle-dot',
    items: [
      {
        id: 'wheels-01',
        sectionId: 'wheels',
        title: 'Inspect all four wheels for scratches or curb damage',
        referenceHint: 'Rim outer lip, spokes, and aero cover inspection'
      },
      {
        id: 'wheels-02',
        sectionId: 'wheels',
        title: 'Make sure all lug nuts are present',
        referenceHint: 'Complete set of seated lug nuts / covers on each wheel hub'
      },
      {
        id: 'wheels-03',
        sectionId: 'wheels',
        title: 'Check tire condition',
        referenceHint: 'Sidewalls, tread surface, and bead area free of cuts or bulges'
      },
      {
        id: 'wheels-04',
        sectionId: 'wheels',
        title: 'Check tire pressure',
        referenceHint: 'Door jamb PSI spec label and center display tire pressure screen'
      },
      {
        id: 'wheels-05',
        sectionId: 'wheels',
        title: 'Make sure valve stem caps are installed',
        referenceHint: 'Valve stem cap snug on all four wheels'
      },
      {
        id: 'wheels-06',
        sectionId: 'wheels',
        title: 'Visually check the brakes',
        referenceHint: 'Rotor face and brake caliper viewed through wheel spokes'
      }
    ]
  },
  {
    id: 'doors',
    title: 'DOORS, SEALS, AND OPENINGS',
    icon: 'door-open',
    items: [
      {
        id: 'doors-01',
        sectionId: 'doors',
        title: 'Open and close every door',
        referenceHint: 'Smooth door swing and crisp flush latch on all four doors'
      },
      {
        id: 'doors-02',
        sectionId: 'doors',
        title: 'Test every exterior door handle',
        referenceHint: 'Exterior door handle extension, grab feel, and flush retraction'
      },
      {
        id: 'doors-03',
        sectionId: 'doors',
        title: 'Check weather stripping',
        referenceHint: 'Continuous perimeter weather stripping along door frames'
      },
      {
        id: 'doors-04',
        sectionId: 'doors',
        title: 'Make sure seals are not loose or damaged',
        referenceHint: 'Close-up of rubber seal corners with no tears, pinches, or gaps'
      },
      {
        id: 'doors-05',
        sectionId: 'doors',
        title: 'Open and close the rear hatch',
        referenceHint: 'Powered rear hatch full open height and clean closing latch'
      },
      {
        id: 'doors-06',
        sectionId: 'doors',
        title: 'Test the lower tailgate',
        referenceHint: 'Tailgate release, hinge damping, and level resting position'
      },
      {
        id: 'doors-07',
        sectionId: 'doors',
        title: 'Make sure everything operates without binding',
        referenceHint: 'Clear hinge clearances around doors, rear glass, and tailgate'
      },
      {
        id: 'doors-08',
        sectionId: 'doors',
        title: 'Open and close the charge port door',
        referenceHint: 'Charge port door tap-to-open action and inner cap fit'
      },
      {
        id: 'doors-09',
        sectionId: 'doors',
        title: 'Check charge port alignment',
        referenceHint: 'Closed charge port door sitting flush with surrounding fender'
      }
    ]
  },
  {
    id: 'frunk',
    title: 'FRUNK',
    icon: 'package-open',
    items: [
      {
        id: 'frunk-01',
        sectionId: 'frunk',
        title: 'Open the frunk',
        referenceHint: 'Frunk hood lifted fully showing front storage bay'
      },
      {
        id: 'frunk-02',
        sectionId: 'frunk',
        title: 'Make sure the latch works properly',
        referenceHint: 'Frunk striker bar and central latch mechanism'
      },
      {
        id: 'frunk-03',
        sectionId: 'frunk',
        title: 'Listen for unusual noises',
        referenceHint: 'Frunk struts and power actuator operating quietly'
      },
      {
        id: 'frunk-04',
        sectionId: 'frunk',
        title: 'Make sure the frunk closes securely',
        referenceHint: 'Closed hood edge sitting even with both front fenders'
      },
      {
        id: 'frunk-05',
        sectionId: 'frunk',
        title: 'Confirm included charger/accessories are present',
        referenceHint: 'Portable charger bag, cables, and included accessories in frunk'
      },
      {
        id: 'frunk-06',
        sectionId: 'frunk',
        title: 'Check the frunk plastics and trim',
        referenceHint: 'Interior liner panels, floor mat, and surrounding trim clips'
      },
      {
        id: 'frunk-07',
        sectionId: 'frunk',
        title: 'Locate the windshield washer fluid fill',
        referenceHint: 'Washer fluid filler cap location under frunk trim cover'
      },
      {
        id: 'frunk-08',
        sectionId: 'frunk',
        title: 'Locate the high-voltage emergency information',
        referenceHint: 'First-responder / high-voltage disconnect label under hood'
      }
    ]
  },
  {
    id: 'cameras',
    title: 'CAMERAS AND EXTERIOR LIGHTS',
    icon: 'camera',
    items: [
      {
        id: 'cameras-01',
        sectionId: 'cameras',
        title: 'Inspect exterior camera lenses for cracks or damage',
        referenceHint: 'Front, mirror, B-pillar, and rear exterior camera lens glass'
      },
      {
        id: 'cameras-02',
        sectionId: 'cameras',
        title: 'Confirm every camera displays correctly',
        referenceHint: 'Center display camera switcher showing crisp, clear feeds'
      },
      {
        id: 'cameras-03',
        sectionId: 'cameras',
        title: 'Check front camera',
        referenceHint: 'Front bumper camera live view on center screen'
      },
      {
        id: 'cameras-04',
        sectionId: 'cameras',
        title: 'Check side cameras',
        referenceHint: 'Left and right side repeater camera live views'
      },
      {
        id: 'cameras-05',
        sectionId: 'cameras',
        title: 'Check rear camera',
        referenceHint: 'Rear backup camera feed with clear guidelines'
      },
      {
        id: 'cameras-06',
        sectionId: 'cameras',
        title: 'Check overhead/360-degree camera view',
        referenceHint: 'Top-down stitched surround view with properly aligned lines'
      },
      {
        id: 'cameras-07',
        sectionId: 'cameras',
        title: 'Check headlights',
        referenceHint: 'Front LED light bar and main low-beam headlights illuminated'
      },
      {
        id: 'cameras-08',
        sectionId: 'cameras',
        title: 'Check high beams',
        referenceHint: 'High beam indicator and dual headlight projection'
      },
      {
        id: 'cameras-09',
        sectionId: 'cameras',
        title: 'Check front and rear turn signals',
        referenceHint: 'Left and right amber turn signals front and rear'
      },
      {
        id: 'cameras-10',
        sectionId: 'cameras',
        title: 'Check hazard lights',
        referenceHint: 'All four corners flashing evenly with hazards active'
      },
      {
        id: 'cameras-11',
        sectionId: 'cameras',
        title: 'Check taillights',
        referenceHint: 'Full-width rear LED light bar illuminated evenly'
      },
      {
        id: 'cameras-12',
        sectionId: 'cameras',
        title: 'Check brake lights with another person if possible',
        referenceHint: 'Rear brake lamps and center high-mount stop lamp lit'
      }
    ]
  },
  {
    id: 'interior',
    title: 'INTERIOR',
    icon: 'armchair',
    items: [
      {
        id: 'interior-01',
        sectionId: 'interior',
        title: 'Check seats for cuts, scratches, stains, or damage',
        referenceHint: 'Front and rear seat cushions, bolsters, and headrests'
      },
      {
        id: 'interior-02',
        sectionId: 'interior',
        title: 'Inspect stitching',
        referenceHint: 'Close-up of seat seams, steering wheel, and console stitching'
      },
      {
        id: 'interior-03',
        sectionId: 'interior',
        title: 'Inspect dashboard and trim',
        referenceHint: 'Upper dash surface, vents, and display bezel fitment'
      },
      {
        id: 'interior-04',
        sectionId: 'interior',
        title: 'Inspect wood trim',
        referenceHint: 'Natural grain wood dash and door inlay free of chips or gaps'
      },
      {
        id: 'interior-05',
        sectionId: 'interior',
        title: 'Check door panels',
        referenceHint: 'Interior door cards, armrests, and switch bezels'
      },
      {
        id: 'interior-06',
        sectionId: 'interior',
        title: 'Make sure door pockets are secure',
        referenceHint: 'Lower door storage bins firmly attached with zero rattle'
      },
      {
        id: 'interior-07',
        sectionId: 'interior',
        title: 'Inspect floor mats',
        referenceHint: 'Front and rear floor mats clean and free of tears'
      },
      {
        id: 'interior-08',
        sectionId: 'interior',
        title: 'Make sure floor mats are installed correctly',
        referenceHint: 'Floor mat retention snaps locked cleanly clear of pedals'
      },
      {
        id: 'interior-09',
        sectionId: 'interior',
        title: 'Check cupholder operation',
        referenceHint: 'Center console cupholders opening, holding, and retracting smoothly'
      },
      {
        id: 'interior-10',
        sectionId: 'interior',
        title: 'Check interior panels for anything loose',
        referenceHint: 'A/B/C pillar trims, center console sides, and headliner edges'
      },
      {
        id: 'interior-11',
        sectionId: 'interior',
        title: 'Check panoramic glass for cracks or defects',
        referenceHint: 'Interior upward view of panoramic roof glass and perimeter seal'
      },
      {
        id: 'interior-12',
        sectionId: 'interior',
        title: 'Check interior lights',
        referenceHint: 'Overhead reading lamps, footwell lighting, and cabin accent LEDs'
      }
    ]
  },
  {
    id: 'seats',
    title: 'SEATS, DOORS, AND SAFETY',
    icon: 'shield-check',
    items: [
      {
        id: 'seats-01',
        sectionId: 'seats',
        title: 'Test the powered front seats',
        referenceHint: 'Side seat controls for tilt, height, and lumbar adjustments'
      },
      {
        id: 'seats-02',
        sectionId: 'seats',
        title: 'Move seats forward and backward',
        referenceHint: 'Full track travel of both driver and passenger front seats'
      },
      {
        id: 'seats-03',
        sectionId: 'seats',
        title: 'Test rear seat folding',
        referenceHint: 'Rear seatback release levers and flat fold-down clearance'
      },
      {
        id: 'seats-04',
        sectionId: 'seats',
        title: 'Check every seat belt',
        referenceHint: 'All belt webbing pulled fully out, latched, and retracting smoothly'
      },
      {
        id: 'seats-05',
        sectionId: 'seats',
        title: 'Locate the front door emergency manual releases',
        referenceHint: 'Emergency manual mechanical release handle inside front doors'
      },
      {
        id: 'seats-06',
        sectionId: 'seats',
        title: 'Test all window switches',
        referenceHint: 'Driver master switch panel controlling each door window'
      },
      {
        id: 'seats-07',
        sectionId: 'seats',
        title: 'Test the button that drops all windows',
        referenceHint: 'All-windows-down control lowering all windows together'
      },
      {
        id: 'seats-08',
        sectionId: 'seats',
        title: 'Raise all windows and verify proper operation',
        referenceHint: 'Every window closing evenly into top weather seal without bounce-back'
      }
    ]
  },
  {
    id: 'cargo',
    title: 'REAR CARGO AREA',
    icon: 'luggage',
    items: [
      {
        id: 'cargo-01',
        sectionId: 'cargo',
        title: 'Inspect the rear cargo area',
        referenceHint: 'Full rear cargo bay floor, sidewalls, and tie-down loops'
      },
      {
        id: 'cargo-02',
        sectionId: 'cargo',
        title: 'Check for water or moisture underneath the cargo floor',
        referenceHint: 'Dry sub-floor storage tub under lifted cargo panel'
      },
      {
        id: 'cargo-03',
        sectionId: 'cargo',
        title: 'Check storage compartments',
        referenceHint: 'Side cubbies, deck lid hinges, and sub-floor divider fit'
      },
      {
        id: 'cargo-04',
        sectionId: 'cargo',
        title: 'Confirm the tire inflator is present',
        referenceHint: 'Compact tire inflator kit and sealant inside storage compartment'
      },
      {
        id: 'cargo-05',
        sectionId: 'cargo',
        title: 'Confirm spare tire equipment if ordered',
        referenceHint: 'Optional compact spare tire, jack, lug wrench, and puck'
      },
      {
        id: 'cargo-06',
        sectionId: 'cargo',
        title: 'Test the 12V outlet',
        referenceHint: 'Rear cargo 12V accessory outlet cover and power test'
      },
      {
        id: 'cargo-07',
        sectionId: 'cargo',
        title: 'Test the 120V outlet',
        referenceHint: 'Rear cargo 120V AC household outlet enabled on screen'
      },
      {
        id: 'cargo-08',
        sectionId: 'cargo',
        title: 'Check child seat tether locations if needed',
        referenceHint: 'Rear LATCH lower anchors and top tether points'
      }
    ]
  },
  {
    id: 'accessories',
    title: 'RIVIAN ACCESSORIES',
    icon: 'flashlight',
    items: [
      {
        id: 'accessories-01',
        sectionId: 'accessories',
        title: 'Test the Rivian flashlight',
        referenceHint: 'Driver door pocket flashlight release and power button'
      },
      {
        id: 'accessories-02',
        sectionId: 'accessories',
        title: 'Make sure it cycles through brightness levels',
        referenceHint: 'Multiple LED brightness modes cycling cleanly'
      },
      {
        id: 'accessories-03',
        sectionId: 'accessories',
        title: 'Make sure it docks correctly',
        referenceHint: 'Flashlight seated flush and charging inside door dock'
      }
    ]
  },
  {
    id: 'software',
    title: 'SOFTWARE AND CENTER DISPLAY',
    icon: 'monitor',
    items: [
      {
        id: 'software-01',
        sectionId: 'software',
        title: 'Go through the Rivian vehicle tour',
        referenceHint: 'On-screen R2 welcome walkthrough / vehicle tour prompt'
      },
      {
        id: 'software-02',
        sectionId: 'software',
        title: 'Verify the vehicle software is up to date',
        referenceHint: 'Settings > Updates screen showing current software version'
      },
      {
        id: 'software-03',
        sectionId: 'software',
        title: 'Check the driver display',
        referenceHint: 'Instrument cluster screen clarity, range, and warning icons'
      },
      {
        id: 'software-04',
        sectionId: 'software',
        title: 'Familiarize yourself with the center screen',
        referenceHint: 'Main touchscreen responsiveness, dock, and climate controls'
      },
      {
        id: 'software-05',
        sectionId: 'software',
        title: 'Review your vehicle configuration',
        referenceHint: 'About / Vehicle Specs page on center display'
      },
      {
        id: 'software-06',
        sectionId: 'software',
        title: 'Verify wheels, interior, and configuration are correct',
        referenceHint: 'Rendered R2 matching your ordered paint, wheels, and interior'
      },
      {
        id: 'software-07',
        sectionId: 'software',
        title: 'Check active upgrades',
        referenceHint: 'Upgrades & subscriptions section listing purchased features'
      }
    ]
  },
  {
    id: 'autonomy',
    title: 'AUTONOMY / DRIVER ASSISTANCE',
    icon: 'compass',
    items: [
      {
        id: 'autonomy-01',
        sectionId: 'autonomy',
        title: 'Go through the Autonomy tutorial',
        referenceHint: 'Driver+ / Autonomy onboarding screen on center display'
      },
      {
        id: 'autonomy-02',
        sectionId: 'autonomy',
        title: 'Verify Autonomy Plus if purchased',
        referenceHint: 'Autonomy Plus active license status in Driver Assistance settings'
      },
      {
        id: 'autonomy-03',
        sectionId: 'autonomy',
        title: 'Check lane-change-on-command settings',
        referenceHint: 'Toggle for assisted lane change on turn-signal command'
      },
      {
        id: 'autonomy-04',
        sectionId: 'autonomy',
        title: 'Check speed-related Autonomy settings',
        referenceHint: 'Set speed offset and speed-limit adaptation preferences'
      },
      {
        id: 'autonomy-05',
        sectionId: 'autonomy',
        title: 'Check collision warning settings',
        referenceHint: 'Forward collision warning sensitivity selector'
      },
      {
        id: 'autonomy-06',
        sectionId: 'autonomy',
        title: 'Check emergency braking settings',
        referenceHint: 'Automatic emergency braking enabled confirmation'
      },
      {
        id: 'autonomy-07',
        sectionId: 'autonomy',
        title: 'Check lane departure warning',
        referenceHint: 'Lane keeping / departure alert mode selector'
      }
    ]
  },
  {
    id: 'navigation',
    title: 'NAVIGATION AND CHARGING',
    icon: 'map-pin',
    items: [
      {
        id: 'navigation-01',
        sectionId: 'navigation',
        title: 'Open navigation',
        referenceHint: 'Full-screen R2 map and GPS location lock'
      },
      {
        id: 'navigation-02',
        sectionId: 'navigation',
        title: 'Search for charging stations',
        referenceHint: 'Nearby fast-charging stations list on navigation screen'
      },
      {
        id: 'navigation-03',
        sectionId: 'navigation',
        title: 'Check charger filtering',
        referenceHint: 'Charging filter drawer showing speed and network filters'
      },
      {
        id: 'navigation-04',
        sectionId: 'navigation',
        title: 'Hide incompatible chargers if desired',
        referenceHint: 'Toggle hiding incompatible connector types'
      },
      {
        id: 'navigation-05',
        sectionId: 'navigation',
        title: 'Filter stations requiring adapters',
        referenceHint: 'Adapter-required filter setting in charging preferences'
      },
      {
        id: 'navigation-06',
        sectionId: 'navigation',
        title: 'Check charger ratings/scores',
        referenceHint: 'Reliability score badge displayed on charging station cards'
      },
      {
        id: 'navigation-07',
        sectionId: 'navigation',
        title: 'Open a station and verify connector types',
        referenceHint: 'Station detail sheet listing plug types and stall counts'
      },
      {
        id: 'navigation-08',
        sectionId: 'navigation',
        title: 'Check nearby food, restrooms, and amenities',
        referenceHint: 'Amenities icons on charging station detail card'
      },
      {
        id: 'navigation-09',
        sectionId: 'navigation',
        title: 'Know what adapter you need for chargers in your area',
        referenceHint: 'NACS / CCS adapter reference for local charging networks'
      }
    ]
  },
  {
    id: 'music',
    title: 'MUSIC AND CONNECTIVITY',
    icon: 'music',
    items: [
      {
        id: 'music-01',
        sectionId: 'music',
        title: 'Set up your preferred music services',
        referenceHint: 'Media app launcher showing available streaming apps'
      },
      {
        id: 'music-02',
        sectionId: 'music',
        title: 'Sign into Apple Music if used',
        referenceHint: 'Apple Music QR code sign-in screen in media player'
      },
      {
        id: 'music-03',
        sectionId: 'music',
        title: 'Test Bluetooth',
        referenceHint: 'Paired phone listed under Bluetooth Devices in settings'
      },
      {
        id: 'music-04',
        sectionId: 'music',
        title: 'Test audio playback',
        referenceHint: 'Verify balanced volume and clarity from all speakers'
      },
      {
        id: 'music-05',
        sectionId: 'music',
        title: 'Verify Connect+ if subscribed',
        referenceHint: 'Connect+ active subscription badge and cellular signal'
      }
    ]
  },
  {
    id: 'keys',
    title: 'KEYS AND DRIVERS',
    icon: 'key-round',
    items: [
      {
        id: 'keys-01',
        sectionId: 'keys',
        title: 'Check your listed keys',
        referenceHint: 'Settings > Drivers and Keys overview screen'
      },
      {
        id: 'keys-02',
        sectionId: 'keys',
        title: 'Confirm your phone key',
        referenceHint: 'Phone key listed as paired and connected'
      },
      {
        id: 'keys-03',
        sectionId: 'keys',
        title: 'Confirm key cards',
        referenceHint: 'All received key cards listed as active'
      },
      {
        id: 'keys-04',
        sectionId: 'keys',
        title: 'Confirm key fob if included',
        referenceHint: 'Optional key fob paired and unlocking/locking properly'
      },
      {
        id: 'keys-05',
        sectionId: 'keys',
        title: 'Add additional drivers if needed',
        referenceHint: 'Invite Driver option in vehicle settings or Rivian app'
      }
    ]
  },
  {
    id: 'gear-guard',
    title: 'GEAR GUARD',
    icon: 'shield-alert',
    items: [
      {
        id: 'gear-guard-01',
        sectionId: 'gear-guard',
        title: 'Set up Gear Guard',
        referenceHint: 'Gear Guard main toggle and Motion Cam preferences'
      },
      {
        id: 'gear-guard-02',
        sectionId: 'gear-guard',
        title: 'Install a compatible USB-C drive or SSD if using external storage',
        referenceHint: 'Center console USB-C port with storage drive formatted'
      },
      {
        id: 'gear-guard-03',
        sectionId: 'gear-guard',
        title: 'Check recorded incidents',
        referenceHint: 'Gear Guard Incidents tab showing clip playback'
      },
      {
        id: 'gear-guard-04',
        sectionId: 'gear-guard',
        title: 'Check Motion Cam recordings',
        referenceHint: 'Motion Cam clips list and storage status'
      },
      {
        id: 'gear-guard-05',
        sectionId: 'gear-guard',
        title: 'Check Gear Guard Live View from the app',
        referenceHint: 'Rivian app remote Gear Guard Live View camera feed'
      }
    ]
  },
  {
    id: 'resets',
    title: 'RESETS',
    icon: 'rotate-ccw',
    items: [
      {
        id: 'resets-01',
        sectionId: 'resets',
        title: 'Learn how to perform a soft reset',
        referenceHint: 'Steering wheel outer thumb controls held for infotainment restart'
      },
      {
        id: 'resets-02',
        sectionId: 'resets',
        title: 'Know where the vehicle restart option is in Settings > Maintenance',
        referenceHint: 'Center display Settings > Maintenance > Vehicle Restart button'
      },
      {
        id: 'resets-03',
        sectionId: 'resets',
        title: 'Learn the R2 hard reset procedure',
        referenceHint: 'Full vehicle reset button combination diagram'
      },
      {
        id: 'resets-04',
        sectionId: 'resets',
        title: "Know where to find the reset procedure in the owner's manual/app",
        referenceHint: "Owner's Manual reset guide inside the Rivian mobile app"
      }
    ]
  },
  {
    id: 'app',
    title: 'RIVIAN APP',
    icon: 'smartphone',
    items: [
      {
        id: 'app-01',
        sectionId: 'app',
        title: 'Lock the R2 from the app',
        referenceHint: 'Rivian app lock button confirming mirrors fold & doors lock'
      },
      {
        id: 'app-02',
        sectionId: 'app',
        title: 'Unlock the R2 from the app',
        referenceHint: 'Rivian app unlock action confirming handles present'
      },
      {
        id: 'app-03',
        sectionId: 'app',
        title: 'Open the rear hatch',
        referenceHint: 'Remote rear hatch open control in Rivian app'
      },
      {
        id: 'app-04',
        sectionId: 'app',
        title: 'Close the rear hatch',
        referenceHint: 'Remote rear hatch close confirmation in Rivian app'
      },
      {
        id: 'app-05',
        sectionId: 'app',
        title: 'Open the frunk',
        referenceHint: 'Remote front trunk open button in Rivian app'
      },
      {
        id: 'app-06',
        sectionId: 'app',
        title: 'Test the alarm',
        referenceHint: 'App alarm control (brief test in open area)'
      },
      {
        id: 'app-07',
        sectionId: 'app',
        title: 'Test remote climate controls',
        referenceHint: 'Cabin temperature, heated seats, and defrost controls in app'
      },
      {
        id: 'app-08',
        sectionId: 'app',
        title: 'Check vehicle location',
        referenceHint: 'Live GPS pin matching delivery location on app map'
      },
      {
        id: 'app-09',
        sectionId: 'app',
        title: 'Check estimated remaining miles',
        referenceHint: 'Battery percentage and estimated range displayed on app home'
      },
      {
        id: 'app-10',
        sectionId: 'app',
        title: 'Check software status',
        referenceHint: 'App software version card matching center screen'
      },
      {
        id: 'app-11',
        sectionId: 'app',
        title: 'Check drivers',
        referenceHint: 'Authorized drivers list in Rivian app settings'
      },
      {
        id: 'app-12',
        sectionId: 'app',
        title: 'Check maintenance information',
        referenceHint: 'Maintenance & health status view in Rivian app'
      },
      {
        id: 'app-13',
        sectionId: 'app',
        title: 'Check tire/service information',
        referenceHint: 'Tire pressures and service interval card in app'
      },
      {
        id: 'app-14',
        sectionId: 'app',
        title: 'Check Gear Guard Live View',
        referenceHint: 'Remote camera streaming button in Rivian app'
      }
    ]
  },
  {
    id: 'problem',
    title: 'IF YOU FIND A PROBLEM',
    icon: 'wrench',
    items: [
      {
        id: 'problem-01',
        sectionId: 'problem',
        title: 'Try a soft reset if appropriate',
        referenceHint: 'Quick software glitch check before opening a ticket'
      },
      {
        id: 'problem-02',
        sectionId: 'problem',
        title: "Check the owner's manual in the Rivian app",
        referenceHint: 'In-app searchable R2 manual and quick-help articles'
      },
      {
        id: 'problem-03',
        sectionId: 'problem',
        title: "Use Rivian's diagnostic/service tools",
        referenceHint: 'Rivian app Service & Support tab'
      },
      {
        id: 'problem-04',
        sectionId: 'problem',
        title: 'Add photos or video of the issue',
        referenceHint: 'Clear close-up and wide context shots for service technicians'
      },
      {
        id: 'problem-05',
        sectionId: 'problem',
        title: 'Request a service appointment through the app',
        referenceHint: 'Start a new Service Request flow inside the Rivian app'
      },
      {
        id: 'problem-06',
        sectionId: 'problem',
        title: 'Describe the issue clearly',
        referenceHint: 'Use the Issues Summary in this app to copy exact notes'
      },
      {
        id: 'problem-07',
        sectionId: 'problem',
        title: 'Select an available appointment',
        referenceHint: 'Pick nearest service center or mobile service time slot'
      }
    ]
  }
];

export const ALL_CHECKLIST_ITEMS: ChecklistItem[] = CHECKLIST_SECTIONS.flatMap(
  (section) => section.items
);

export const TOTAL_CHECKLIST_ITEMS = ALL_CHECKLIST_ITEMS.length;

export function findChecklistItem(itemId: string): {
  section: ChecklistSection;
  item: ChecklistItem;
  globalIndex: number;
} | null {
  let index = 0;
  for (const section of CHECKLIST_SECTIONS) {
    for (const item of section.items) {
      if (item.id === itemId) {
        return { section, item, globalIndex: index };
      }
      index += 1;
    }
  }
  return null;
}
