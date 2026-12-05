export const BUSINESS_INFO = {
  brandName: 'SPEIRS PLUMBING',
  legalName: 'Robert W. Speirs Plumbing, Inc.',
  foundedYear: '1961',
  founder: 'Robert W. Speirs',
  phoneDisplay: '801-546-0522',
  phoneHref: 'tel:+18015460522',
  streetAddress: '412 Market Street',
  cityStateZip: 'Kaysville, UT 84037',
  serviceArea: 'Kaysville & Northern Utah',
  instagramHandle: '@speirs.plumbing',
  instagramUrl: 'https://www.instagram.com/speirs.plumbing/',
  emergencyNotice: '24/7 Emergency Service',
  hours: [
    {day: 'Monday – Thursday', time: '7:00 AM – 4:00 PM'},
    {day: 'Friday', time: '7:00 AM – 2:00 PM'},
    {day: 'Saturday – Sunday', time: 'Closed (24/7 Emergency On-Call)'},
  ],
  coreValues: [
    {
      title: 'Honor',
      description:
        'We regard our customers, our employees, and ourselves with excellence and honor on every jobsite.',
    },
    {
      title: 'Work Ethic',
      description:
        'We perform according to principles of quality and fairness—never cutting corners behind finished walls.',
    },
    {
      title: 'Service',
      description:
        'We are honest in providing dependable plumbing products, clean installations, and responsive support.',
    },
    {
      title: 'Positivity',
      description:
        'Moving forward with crew synergy, clear communication, and accountability across Northern Utah.',
    },
  ],
} as const;

export const BRAND_ASSETS = {
  logoTransparent:
    '/assets/images/speirs-plumbing/Original%20Logo/speirs-plumbing-logo-transparent.png',
  logoHighRes:
    '/assets/images/speirs-plumbing/Original%20Logo/speirs-plumbing-logo-highres.jpg',
  heroFleetMountains:
    '/assets/images/speirs-plumbing/Original%20Brand%20Identity/kaysville-fleet-wasatch-hero.jpg',
  warehouseFleetDusk:
    '/assets/images/speirs-plumbing/Original%20Brand%20Identity/kaysville-warehouse-fleet-dusk.jpg',
  headquartersSign:
    '/assets/images/speirs-plumbing/Original%20Brand%20Identity/kaysville-headquarters-sign.jpg',
  warehouseMountains:
    '/assets/images/speirs-plumbing/Original%20Brand%20Identity/kaysville-warehouse-mountains.jpg',
  yardCrewLoading:
    '/assets/images/speirs-plumbing/Original%20Brand%20Identity/kaysville-yard-crew-loading.jpg',
  founderPortrait:
    '/assets/images/speirs-plumbing/Owner%20%26%20Family/robert-w-speirs-founder.jpg',
} as const;

export const RESIDENTIAL_SERVICES = [
  {
    number: '01',
    title: 'Installation & Fixture Repair',
    summary:
      'Diagnosis, repair, and finish installation of faucets, toilets, sinks, showerheads, tubs, and garbage disposers.',
  },
  {
    number: '02',
    title: 'Water Heaters & Tankless Systems',
    summary:
      'Repair, maintenance, and replacement of high-efficiency condensing, indirect, tank, and tankless water heating systems.',
  },
  {
    number: '03',
    title: 'Radiant Heat, Boilers & Snowmelt',
    summary:
      'Hydronic radiant floor heating, boiler mechanical rooms, and automated driveway or walkway snowmelt tubing.',
  },
  {
    number: '04',
    title: 'Drain Cleaning & Camera Inspection',
    summary:
      'Small, medium, and large augers paired with high-pressure sewer jetters and video camera line diagnostics.',
  },
  {
    number: '05',
    title: 'Pressure Reducing Valves (PRV)',
    summary:
      'Regulation of high municipal water main pressure to protect domestic supply lines, fixtures, and appliances.',
  },
  {
    number: '06',
    title: 'Water Filtration, Softening & Gas Lines',
    summary:
      'Whole-home water filtration and conditioning alongside safe gas line installation, testing, and repair.',
  },
  {
    number: '07',
    title: 'Sewer Lines, Ejectors & Sump Pumps',
    summary:
      'Sewer main repair and replacement, sewage ejector pump service, and 24-hour emergency sump pump response.',
  },
] as const;

export const COMMERCIAL_CAPABILITIES = [
  {
    number: '01',
    title: 'Multi-Story Commercial Rough-In & DWV',
    summary:
      'Subterranean concrete podium drains, vertical sanitary stacks, and overhead storm and waste piping for active commercial builds.',
  },
  {
    number: '02',
    title: 'Commercial Fixtures & Fleet Staging',
    summary:
      'High-volume commercial fixture procurement, pre-staging at our Kaysville warehouse, and coordinated multi-floor trim-out.',
  },
  {
    number: '03',
    title: 'Backflow Prevention & Water Supply',
    summary:
      'Reduced pressure zone (RPZ) backflow assemblies, main risers, and high-capacity commercial water supply distribution.',
  },
  {
    number: '04',
    title: 'Responsive Commercial Service & Repair',
    summary:
      'Prompt diagnosis and repair for fixtures, drains, sewer lines, and water supplies to minimize business downtime.',
  },
] as const;

export type ProjectCategory =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Remodels'
  | 'New Construction'
  | 'Repairs';

export interface PortfolioPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  caption: string;
  aspect: 'landscape' | 'portrait';
}

export const PORTFOLIO_GALLERY: PortfolioPhoto[] = [
  {
    id: 'res-boiler-room',
    src: '/assets/images/speirs-plumbing/Residential%20Plumbing/hydronic-boiler-indirect-water-heater.jpg',
    title: 'Hydronic Boiler & Indirect Tank Mechanical Room',
    category: 'Residential',
    caption:
      'Custom copper manifold piping connecting a high-efficiency boiler, indirect domestic tank, and radiant heating zones.',
    aspect: 'portrait',
  },
  {
    id: 'res-snowmelt-driveway',
    src: '/assets/images/speirs-plumbing/Residential%20Plumbing/radiant-driveway-snowmelt-loops.jpg',
    title: 'Full-Driveway Hydronic Snowmelt Grid',
    category: 'Residential',
    caption:
      'Precision-spaced PEX snowmelt loops secured to wire mesh prior to concrete pour for automated winter clearing.',
    aspect: 'landscape',
  },
  {
    id: 'com-crane-site',
    src: '/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-multi-story-crane-site.jpg',
    title: 'Multi-Story Commercial Development',
    category: 'Commercial',
    caption:
      'Active commercial plumbing installation coordinated alongside steel framing and concrete superstructure crews.',
    aspect: 'portrait',
  },
  {
    id: 'com-podium-deck',
    src: '/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-concrete-podium-deck.jpg',
    title: 'Commercial Podium Deck Rough-In',
    category: 'Commercial',
    caption:
      'Speirs Plumbing commercial crew routing underground DWV runs across reinforced concrete podium rebar.',
    aspect: 'portrait',
  },
  {
    id: 'com-rpz-backflow',
    src: '/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-febco-rpz-backflow.jpg',
    title: 'Febco RPZ Backflow Assembly',
    category: 'Commercial',
    caption:
      'Heavy-duty bronze reduced pressure zone backflow preventer fitted on copper risers with certified test tag.',
    aspect: 'portrait',
  },
  {
    id: 'com-lavatories',
    src: '/assets/images/speirs-plumbing/Commercial%20Plumbing/commercial-lavatory-fixture-staging.jpg',
    title: 'Commercial Fixture Warehouse Staging',
    category: 'Commercial',
    caption:
      'Batch-staged commercial wall-hung lavatories inspected at our Kaysville warehouse prior to jobsite delivery.',
    aspect: 'portrait',
  },
  {
    id: 'rem-primary-bath',
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/primary-bath-soaking-tub-dual-shower.jpg',
    title: 'Primary Suite Soaking Tub & Dual Rain Showers',
    category: 'Remodels',
    caption:
      'Architectural bathroom remodel featuring freestanding matte stone tub filler and dual glass-enclosed rain showers.',
    aspect: 'landscape',
  },
  {
    id: 'rem-blue-trough',
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/powder-room-blue-trough-sink.jpg',
    title: 'Wall-Mounted Trough Sink & Concealed Rough-In',
    category: 'Remodels',
    caption:
      'Custom powder room renovation with wall-mounted brushed nickel faucet and precision concealed drain trap.',
    aspect: 'landscape',
  },
  {
    id: 'rem-wet-bar',
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/modern-wet-bar-prep-sink.jpg',
    title: 'Modern White Oak Wet Bar & Prep Sink',
    category: 'Remodels',
    caption:
      'Clean-lined residential wet bar undermount sink and gooseneck fixture integration.',
    aspect: 'landscape',
  },
  {
    id: 'rem-steam-shower',
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/walk-in-steam-shower-marble-bench.jpg',
    title: 'Custom Walk-In Shower with Marble Bench',
    category: 'Remodels',
    caption:
      'Pressure-balanced mixing valves, handheld wand, overhead rain head, and linear drain trim.',
    aspect: 'portrait',
  },
  {
    id: 'rem-double-concrete',
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/custom-double-concrete-trough-vanity.jpg',
    title: 'Double-Faucet Concrete Trough Vanity',
    category: 'Remodels',
    caption:
      'Dual deck-mounted brushed nickel widespread faucets paired with custom concrete basin.',
    aspect: 'portrait',
  },
  {
    id: 'rem-floating-granite',
    src: '/assets/images/speirs-plumbing/Remodeling%20Projects/floating-granite-vanity-wall-toilet.jpg',
    title: 'Floating Stone Vanity & Wall-Hung Carrier Toilet',
    category: 'Remodels',
    caption:
      'In-wall concealed toilet carrier and wall-mounted dark bronze lavatory faucet installation.',
    aspect: 'portrait',
  },
  {
    id: 'nc-foundation-crew',
    src: '/assets/images/speirs-plumbing/New%20Construction/foundation-underground-dwv-crew.jpg',
    title: 'New Construction Foundation DWV Groundwork',
    category: 'New Construction',
    caption:
      'Speirs Plumbing trenching and underground DWV grading inside poured residential foundation walls.',
    aspect: 'landscape',
  },
  {
    id: 'nc-rebar-roughin',
    src: '/assets/images/speirs-plumbing/New%20Construction/rebar-slab-underground-roughin.jpg',
    title: 'Sub-Slab Piping Within Steel Rebar Mat',
    category: 'New Construction',
    caption:
      'High-vis Speirs technician fitting pressure-tested PVC waste lines within structural slab rebar.',
    aspect: 'portrait',
  },
  {
    id: 'nc-framing-stack',
    src: '/assets/images/speirs-plumbing/New%20Construction/framing-dwv-stack-leveling.jpg',
    title: 'Precision DWV Stack Alignment',
    category: 'New Construction',
    caption:
      'Verifying plumb vertical alignment on multi-level residential drain, waste, and vent stacks during framing.',
    aspect: 'portrait',
  },
  {
    id: 'rep-sewer-excavation',
    src: '/assets/images/speirs-plumbing/Plumbing%20Repairs/sewer-excavation-repair-crew.jpg',
    title: 'Exterior Sewer Main Excavation & Repair',
    category: 'Repairs',
    caption:
      'Company-owned excavator and repair crew uncovering and replacing a compromised residential sewer lateral.',
    aspect: 'landscape',
  },
  {
    id: 'rep-inwall-pex',
    src: '/assets/images/speirs-plumbing/Plumbing%20Repairs/in-wall-pex-valve-service.jpg',
    title: 'In-Wall Shower Valve & PEX Supply Service',
    category: 'Repairs',
    caption:
      'Technician expanding cold-expansion PEX supply piping directly onto a brass mixing valve assembly.',
    aspect: 'portrait',
  },
  {
    id: 'res-snowmelt-porch',
    src: '/assets/images/speirs-plumbing/Residential%20Plumbing/radiant-walkway-snowmelt-porch.jpg',
    title: 'Stone Entry Walkway Snowmelt',
    category: 'Residential',
    caption:
      'Curved front entry hydronic PEX tubing installed ahead of decorative stone and concrete finishing.',
    aspect: 'landscape',
  },
  {
    id: 'res-courtyard-snowmelt',
    src: '/assets/images/speirs-plumbing/Residential%20Plumbing/radiant-courtyard-snowmelt-layout.jpg',
    title: 'Residential Courtyard Snowmelt Loops',
    category: 'Residential',
    caption:
      'Continuous hydronic PEX heating runs keeping residential paths ice-free through Northern Utah winters.',
    aspect: 'landscape',
  },
  {
    id: 'res-front-entry-snowmelt',
    src: '/assets/images/speirs-plumbing/Residential%20Plumbing/radiant-front-entry-snowmelt.jpg',
    title: 'Custom Home Front Entry Snowmelt',
    category: 'Residential',
    caption:
      'Full front-approach radiant snowmelt grid tied back to the residence boiler distribution manifold.',
    aspect: 'landscape',
  },
];
