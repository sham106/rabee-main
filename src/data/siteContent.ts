export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  scopeNote: string;
  image: string;
  imageAlt: string;
}

export interface PillarItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
}

export const SITE_IMAGES = {
  heroFleet: '/src/assets/images/hero_logistics_fleet_1795463482475.jpg',
  expressCourier: '/src/assets/images/service_express_courier_1795463481828.jpg',
  businessFreight: '/src/assets/images/service_business_freight_1795463483458.jpg',
  lastMileDispatch: '/src/assets/images/service_last_mile_dispatch_1795463482603.jpg',
  operationsTeam: '/src/assets/images/about_operations_team_1795463483580.jpg',
} as const;

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
] as const;

export const SERVICES_CONTENT: ServiceItem[] = [
  {
    id: 'parcel-courier',
    index: '01',
    title: 'Parcel & Document Delivery',
    summary: 'Structured parcel handling and point-to-point handovers for businesses and individuals.',
    description:
      'Dedicated parcel collection and delivery designed around clear handover accountability, careful handling, and direct communication with senders and recipients across Mauritius. Service parameters and schedules can be tailored as operational specifications are confirmed.',
    scopeNote: 'Commercial and individual consignments · Editable service specification',
    image: SITE_IMAGES.expressCourier,
    imageAlt: 'RABEE uniformed courier handing a sealed parcel to an office reception manager',
  },
  {
    id: 'business-logistics',
    index: '02',
    title: 'Business & Commercial Logistics',
    summary: 'Coordinated stock movement, hub staging, and scheduled business distribution.',
    description:
      'Reliable logistics support for commercial partners requiring orderly consignment staging, recurring branch transfers, and disciplined dispatch coordination. Designed to integrate cleanly with partner workflows and inventory schedules.',
    scopeNote: 'B2B distribution and staging · Editable service specification',
    image: SITE_IMAGES.businessFreight,
    imageAlt: 'Organized modern logistics distribution bay with stacked pallets and shelving',
  },
  {
    id: 'last-mile-dispatch',
    index: '03',
    title: 'Last-Mile Dispatch & Verification',
    summary: 'Accountable final-leg delivery supported by digital barcode and payment checks.',
    description:
      'Focused final-mile execution built for clarity at the doorstep. Our field operations incorporate structured parcel verification workflows so drivers and dispatch coordinators maintain accurate handover records.',
    scopeNote: 'Field dispatch and verification · Editable service specification',
    image: SITE_IMAGES.lastMileDispatch,
    imageAlt: 'Clean organized delivery vehicle cargo area with strapped parcel boxes ready for dispatch',
  },
];

export const WHY_CHOOSE_RABEE: PillarItem[] = [
  {
    id: 'reliability',
    index: '01',
    title: 'Reliability',
    description:
      'Consistent operational discipline from collection through handover, grounded in clear procedures and dependable scheduling.',
  },
  {
    id: 'professional-service',
    index: '02',
    title: 'Professional Service',
    description:
      'Courteous, uniformed field personnel and responsive coordination staff committed to representing your business well.',
  },
  {
    id: 'efficient-delivery',
    index: '03',
    title: 'Efficient Delivery',
    description:
      'Streamlined dispatch preparation, organized load handling, and practical verification tools that keep movements orderly.',
  },
  {
    id: 'customer-focused',
    index: '04',
    title: 'Customer-Focused Solutions',
    description:
      'Direct communication and adaptable service coordination shaped around the practical needs of Mauritian businesses and recipients.',
  },
];

export const CORE_VALUES: ValueItem[] = [
  {
    id: 'accountability',
    title: 'Accountability',
    description:
      'Every parcel entrusted to RABEE represents a commitment between sender and recipient. We treat each consignment with clear ownership at every handover point.',
  },
  {
    id: 'clarity',
    title: 'Operational Clarity',
    description:
      'Straightforward procedures, transparent verification, and honest communication replace guesswork for both our commercial clients and our field drivers.',
  },
  {
    id: 'stewardship',
    title: 'Careful Stewardship',
    description:
      'Proper vehicle loading, secure packaging discipline, and attentive field handling protect the integrity of goods in transit.',
  },
  {
    id: 'respect',
    title: 'Respect for Time & People',
    description:
      'We value the schedules of businesses, recipients, and our own operations team, working methodically to keep commitments orderly.',
  },
];

export const CONTACT_PLACEHOLDERS = {
  officeLabel: 'Head Office (Placeholder)',
  addressLines: [
    '[Street Address Placeholder]',
    '[Port Louis / Business District], Mauritius',
  ],
  phonePlaceholder: '+230 [000 0000] (Placeholder)',
  emailPlaceholder: 'enquiries@rabee-logistics.example (Placeholder)',
  hoursPlaceholder: 'Monday – Friday, 08:30 – 17:00 MUT (Placeholder)',
  notice:
    'Official RABEE telephone numbers, street address, and direct email channels are being finalized and will be updated here prior to public launch.',
} as const;
