export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string; // SVG path string
  applications: string[];
};

export const categories: Category[] = [
  {
    slug: 'hinges',
    name: 'Hinges',
    tagline: 'Walk-in · Reach-in · Truck body',
    description:
      'Spring-loaded, cam-lift, and edge-mount hinges engineered for continuous cold-room cycling. Stainless and chrome-plated zinc variants.',
    icon: 'M4 6h16v4H4zM4 14h16v4H4z',
    applications: ['Walk-in', 'Reach-in', 'Truck body'],
  },
  {
    slug: 'latches-locks',
    name: 'Latches & Locks',
    tagline: 'Safety release · Strike · Cam',
    description:
      'Inside-release safety latches, strike plates, and lockable cams to NSF and EN standards — keep cold in and intruders out.',
    icon: 'M12 3a5 5 0 00-5 5v3H5v10h14V11h-2V8a5 5 0 00-5-5z',
    applications: ['Cold rooms', 'Freezers', 'Reach-ins'],
  },
  {
    slug: 'door-closers',
    name: 'Door Closers',
    tagline: 'Hydraulic · Pneumatic · Auto-return',
    description:
      'Calibrated automatic closers that seal the door every time, reducing temperature loss and compressor cycling.',
    icon: 'M4 12h16M14 6l6 6-6 6',
    applications: ['Walk-in', 'Swing doors'],
  },
  {
    slug: 'gaskets',
    name: 'Gaskets',
    tagline: 'Magnetic · Press-in · Wedge',
    description:
      'PVC and dart-lock gaskets with magnetic inserts, cut-to-size. Energy-efficient sealing that passes the dollar-bill test.',
    icon: 'M3 5h18v14H3zM6 8h12M6 12h12M6 16h12',
    applications: ['All refrigerated doors'],
  },
  {
    slug: 'pressure-relief-valves',
    name: 'Pressure Relief Valves',
    tagline: 'Freezer · Blast · Cold store',
    description:
      'Heated PRVs that equalize vacuum on door closure in freezer rooms, preventing structural stress and door lock-out.',
    icon: 'M12 3v9m0 0l-4-4m4 4l4-4M5 21h14',
    applications: ['Freezers', 'Blast chillers'],
  },
  {
    slug: 'pvc-curtains',
    name: 'PVC Profiles & Curtains',
    tagline: 'Strip curtains · Flexible doors',
    description:
      'Heavy-duty PVC strip curtains and profiles — standard, freezer grade, and anti-static — that keep cold zones sealed while traffic flows.',
    icon: 'M4 4h16v16H4zM8 4v16M12 4v16M16 4v16',
    applications: ['Cold rooms', 'Loading bays', 'Production'],
  },
  {
    slug: 'heating-elements',
    name: 'Heating Elements',
    tagline: 'Frame · Drain · Gasket',
    description:
      'Silicone-insulated heating cables and pre-formed frames to prevent condensation, frost build-up, and drain freeze.',
    icon: 'M6 3v4M10 3v4M14 3v4M18 3v4M4 11h16l-2 10H6z',
    applications: ['Freezer frames', 'Drain lines', 'Gaskets'],
  },
  {
    slug: 'sliding-accessories',
    name: 'Sliding Door Accessories',
    tagline: 'Track · Carriage · Handle',
    description:
      'Track systems, carriages, handles and guides for sliding cold-room doors. Smooth travel under full insulated load.',
    icon: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4',
    applications: ['Sliding cold rooms', 'Logistics'],
  },
  {
    slug: 'shelving',
    name: 'Shelving Systems',
    tagline: 'NSF · Adjustable · Epoxy',
    description:
      'Modular cold-room shelving — epoxy and stainless — with high load ratings and tool-free height adjustment.',
    icon: 'M4 4h16v4H4zM4 10h16v4H4zM4 16h16v4H4z',
    applications: ['Cold rooms', 'Kitchens', 'Pharma'],
  },
  {
    slug: 'truck-hardware',
    name: 'Truck Hardware',
    tagline: 'Body · Rear · Side',
    description:
      'Heavy-duty hinges, locking gear, handles and bumpers for refrigerated truck bodies and trailers.',
    icon: 'M3 16V8h11l3 4h4v4M3 16h18M6 18a2 2 0 100-4 2 2 0 000 4zM17 18a2 2 0 100-4 2 2 0 000 4z',
    applications: ['Reefer trucks', 'Trailers'],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
