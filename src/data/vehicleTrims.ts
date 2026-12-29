export interface VehicleTrimOption {
  id: string;
  label: string;
  details: string;
}

export interface VehicleTrimGroup {
  id: string;
  title: string;
  subtitle: string;
  options: VehicleTrimOption[];
}

export const VEHICLE_TRIM_GROUPS: VehicleTrimGroup[] = [
  {
    id: 'r2',
    title: 'Rivian R2',
    subtitle: 'Midsize 5-Seat SUV',
    options: [
      {
        id: 'r2-standard',
        label: 'R2 Standard',
        details: 'Single-Motor RWD • 350 hp • 275+ mi range'
      },
      {
        id: 'r2-premium',
        label: 'R2 Premium',
        details: 'RWD (365 hp) / Dual-Motor AWD (450 hp) • up to 345 mi'
      },
      {
        id: 'r2-performance',
        label: 'R2 Performance',
        details: 'Dual-Motor AWD • 656 hp • 330 mi range'
      }
    ]
  },
  {
    id: 'r1s',
    title: 'Rivian R1S',
    subtitle: '3-Row 7-Seat SUV',
    options: [
      {
        id: 'r1s-premium',
        label: 'R1S Premium (Dual)',
        details: 'Dual-Motor AWD • 533–665 hp • up to 410 mi'
      },
      {
        id: 'r1s-performance',
        label: 'R1S Performance (Tri)',
        details: 'Tri-Motor AWD • 850 hp • 371 mi range'
      },
      {
        id: 'r1s-quad',
        label: 'R1S Quad',
        details: 'Quad-Motor AWD • 1,025 hp • 374 mi range'
      }
    ]
  },
  {
    id: 'r1t',
    title: 'Rivian R1T',
    subtitle: 'All-Electric Pickup Truck',
    options: [
      {
        id: 'r1t-premium',
        label: 'R1T Premium (Dual)',
        details: 'Dual-Motor AWD • 533–665 hp • up to 420 mi'
      },
      {
        id: 'r1t-performance',
        label: 'R1T Performance (Tri)',
        details: 'Tri-Motor AWD • 850 hp • 405 mi range'
      },
      {
        id: 'r1t-quad',
        label: 'R1T Quad',
        details: 'Quad-Motor AWD • 1,025 hp • 2.5s 0–60 mph'
      }
    ]
  },
  {
    id: 'other',
    title: 'Upcoming & Commercial',
    subtitle: 'Additional Rivian Models',
    options: [
      {
        id: 'r3',
        label: 'R3',
        details: 'Compact Crossover'
      },
      {
        id: 'r3x',
        label: 'R3X',
        details: 'Rally-Inspired Off-Road Crossover'
      },
      {
        id: 'edv',
        label: 'Rivian Commercial Van (EDV)',
        details: 'Electric Delivery Van'
      }
    ]
  }
];

export const ALL_VEHICLE_TRIMS: VehicleTrimOption[] = VEHICLE_TRIM_GROUPS.flatMap(
  (group) => group.options
);
