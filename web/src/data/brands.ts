export type Brand = {
  slug: string;
  name: string;
  country: string;
  since: number;
  tagline: string;
  logo: string;
  description: string;
  specialties: string[];
};

export const brands: Brand[] = [
  {
    slug: 'castel',
    name: 'Castel',
    country: 'Italy',
    since: 1961,
    tagline: 'Refrigeration components, engineered in Milan.',
    logo: 'photos/brands/Castel.webp',
    description:
      'Castel S.r.l. is a world-recognized manufacturer of components for refrigeration and air-conditioning systems. Valves, filter driers, sight glasses and solenoids — trusted across commercial and industrial cold chain.',
    specialties: ['Solenoid valves', 'Filter driers', 'Sight glasses', 'Pressure controls'],
  },
  {
    slug: 'fermod',
    name: 'Fermod',
    country: 'France',
    since: 1946,
    tagline: 'The original cold-room hinge.',
    logo: 'photos/brands/Fermod.webp',
    description:
      'Fermod is the reference for cold-room door hardware: hinges, latches, heating frames and sliding systems used worldwide in supermarkets, pharma and food processing.',
    specialties: ['Hinges', 'Latches', 'Sliding systems', 'Heating frames'],
  },
  {
    slug: 'dan-doors',
    name: 'Dan-Doors',
    country: 'Denmark',
    since: 1966,
    tagline: 'High-performance cold room door systems.',
    logo: 'photos/brands/Dan-doors.webp',
    description:
      'Dan-Doors engineers complete insulated door solutions — hinged, sliding, and automatic — for the most demanding cold-storage and deep-freeze environments.',
    specialties: ['Sliding doors', 'Hinged doors', 'Automatic systems'],
  },
  {
    slug: 'kason',
    name: 'Kason',
    country: 'USA',
    since: 1926,
    tagline: 'Commercial refrigeration hardware, since 1926.',
    logo: 'photos/brands/logo-2.webp',
    description:
      'Kason Industries supplies walk-in and reach-in hardware — hinges, latches, closers, gaskets — to refrigeration OEMs and aftermarket across North America and beyond.',
    specialties: ['Walk-in hinges', 'Latches', 'Door closers', 'Gaskets'],
  },
  {
    slug: 'miv',
    name: 'MIV',
    country: 'Italy',
    since: 1978,
    tagline: 'Precision hinges for industrial refrigeration.',
    logo: 'photos/brands/logo1.webp',
    description:
      'MIV S.r.l. manufactures high-precision hinges and door hardware tailored for cold chain, truck bodies, and commercial refrigeration.',
    specialties: ['Precision hinges', 'Truck hardware', 'Sliding accessories'],
  },
  {
    slug: 'extruflex',
    name: 'Extruflex',
    country: 'France',
    since: 1965,
    tagline: 'Flexible PVC solutions for industry.',
    logo: 'photos/brands/logo7.webp',
    description:
      'Extruflex produces PVC strip curtains, flexible doors, and profiles for temperature-controlled environments, clean rooms, and industrial entrances.',
    specialties: ['PVC curtains', 'Flexible doors', 'Profiles'],
  },
  {
    slug: 'danfoss',
    name: 'Danfoss',
    country: 'Denmark',
    since: 1933,
    tagline: 'Engineering tomorrow.',
    logo: 'photos/brands/New-Project.webp',
    description:
      'Danfoss is a global leader in refrigeration and heating controls. Heating cables, thermostats, and electronic controls for the cold chain.',
    specialties: ['Heating cables', 'Thermostats', 'Electronic controls'],
  },
];

export const getBrand = (slug: string) => brands.find((b) => b.slug === slug);
