export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  scopeNote: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
}

// Imported as modules so Vite bundles and hashes them. Raw '/src/...' URL strings only
// resolve in the dev server and 404 in a production build.
import leMorneImg from '../assets/images/le_morne_mauritius.webp';
import parcelHandoverImg from '../assets/images/parcel_handover.webp';
import vanLoadingImg from '../assets/images/van_loading.webp';
import vanReadyImg from '../assets/images/van_ready.webp';
import vanCutoutImg from '../assets/images/rabee_van_cutout.webp';
import ridersWantedImg from '../assets/images/riders_wanted.webp';

export const SITE_IMAGES = {
  heroStudioVan: '/assets/aistudio/1796378533375_546f9840.jpg',
  /** Le Morne, Mauritius. By dronepicr, CC BY 2.0: keep the credit in PublicFooter while this is used. */
  heroIsland: leMorneImg,
  /** Transparent background; the van is cut off on its right, so keep that side against an edge. */
  vanCutout: vanCutoutImg,
  vanReady: vanReadyImg,
  vanLoading: vanLoadingImg,
  parcelHandover: parcelHandoverImg,
  ridersWanted: ridersWantedImg,
  // Web-optimised copy for display; the full-resolution PNG is offered as a download.
  careersRiderPoster: '/assets/aistudio/careers_rider_poster.webp',
  careersRiderPosterDownload: '/assets/aistudio/image_bbcce0b1.png',
} as const;

export const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
] as const;

export const MAURITIUS_REGIONS = [
  'Port Louis & North-West',
  'Pamplemousses & Rivière du Rempart (North)',
  'Plaines Wilhems & Moka (Central)',
  'Flacq (East)',
  'Grand Port & Savanne (South)',
  'Black River (West)',
] as const;

/** Picture cards shown under the hero on the home page. */
export const QUICK_ACTIONS = [
  {
    id: 'pickup',
    title: 'Schedule a package pickup',
    description: 'Tell us where and when. We collect and deliver.',
    cta: 'Schedule a pickup',
    to: '/pickup',
    image: SITE_IMAGES.parcelHandover,
    imageAlt: 'Courier handing over a RABEE parcel',
  },
  {
    id: 'business',
    title: 'Delivery for your business',
    description: 'We take your products to your customers.',
    cta: 'Request delivery services',
    to: '/business',
    image: SITE_IMAGES.vanLoading,
    imageAlt: 'RABEE van being loaded with parcels',
  },
  {
    id: 'rider',
    title: 'Become a RABEE rider',
    description: 'We are hiring riders across Mauritius.',
    cta: 'Apply now',
    to: '/careers#apply',
    image: SITE_IMAGES.ridersWanted,
    imageAlt: 'RABEE poster: riders for delivery across Mauritius',
  },
] as const;

export interface HeroDispatchMode {
  id: string;
  tabLabel: string;
  ctaLabel: string;
  subject: string;
  windowTitle: string;
  promise: string;
  flowNote: string;
}

export const HERO_DISPATCH_MODES: HeroDispatchMode[] = [
  {
    id: 'single',
    tabLabel: 'Single Parcel',
    ctaLabel: 'Parcel Pickup',
    subject: 'Single Parcel Door Delivery',
    windowTitle: 'Direct home & office door delivery',
    promise:
      'Prompt collection from your door and straight routing to the recipient—never left at outer gates or held in slow queues.',
    flowNote: 'Fast Pickup → Direct Van → Door Handover',
  },
  {
    id: 'business',
    tabLabel: 'Retail Runs',
    ctaLabel: 'Business Dispatch',
    subject: 'Business & Retail Dispatch',
    windowTitle: 'Scheduled daily runs for brands',
    promise:
      'Fixed pickup cutoffs, careful cargo staging, and punctual doorstep arrivals that protect your business reputation.',
    flowNote: 'Fixed Cutoff → Sorted Run → Verified Arrival',
  },
  {
    id: 'urgent',
    tabLabel: 'Urgent Door',
    ctaLabel: 'Express Dispatch',
    subject: 'Urgent Same-Day Door Delivery',
    windowTitle: 'Priority same-day island transit',
    promise:
      'When timing is critical, your consignment skips warehouse backlog and moves straight onto the next departing vehicle.',
    flowNote: 'Priority Intake → Non-Stop Route → Direct Door',
  },
];

export const HERO_PILLARS = [
  {
    index: '01',
    title: 'Prompt Intake',
    detail: 'Assigned straight to outbound vans',
  },
  {
    index: '02',
    title: 'Zero Delays',
    detail: 'Fixed departures without holding stalls',
  },
  {
    index: '03',
    title: 'Door Handover',
    detail: 'Delivered politely right to your door',
  },
] as const;

export const SERVICES_CONTENT: ServiceItem[] = [
  {
    id: 'parcel-courier',
    index: '01',
    title: 'Express Door-to-Door Parcel Delivery',
    tagline: 'Direct pickup to doorstep arrival',
    summary:
      'Fast collection and direct delivery to homes and offices across Mauritius—built to arrive on schedule without depot delays.',
    description:
      'Built for senders and recipients who cannot afford late arrivals or missed handoffs. RABEE collects your parcel promptly, assigns it directly to an active island route, and delivers straight to the recipient’s door with courteous service at every step.',
    scopeNote: 'Island-wide door delivery · Same-day & next-day windows',
    highlights: [
      'Direct doorstep handover to recipient',
      'Prompt collection with zero depot bottlenecks',
      'Proactive arrival coordination before drop-off',
    ],
    image: SITE_IMAGES.parcelHandover,
    imageAlt: 'Courier handing a RABEE parcel to a customer at a reception desk',
  },
  {
    id: 'business-logistics',
    index: '02',
    title: 'Scheduled Business & Retail Dispatch',
    tagline: 'Reliable daily runs for growing brands',
    summary:
      'Consistent commercial pickups, rapid sorting, and on-time customer deliveries that protect your brand reputation.',
    description:
      'When your customers order from you, delivery speed defines how they judge your business. We partner with Mauritian retailers, offices, and commercial teams to run punctual daily collections and predictable door deliveries that arrive when promised.',
    scopeNote: 'Commercial pickups · Predictable SLA dispatch',
    highlights: [
      'Fixed daily collection cutoffs that hold',
      'Organized loading to protect fragile goods',
      'Direct communication with your operations team',
    ],
    image: SITE_IMAGES.vanLoading,
    imageAlt: 'Courier loading RABEE parcels into a RABEE van',
  },
  {
    id: 'last-mile-dispatch',
    index: '03',
    title: 'Verified Final-Mile Handover',
    tagline: 'Fast, accountable completion at the door',
    summary:
      'Clean final-leg execution where drivers verify parcel payment readiness right at the doorstep so nothing slows the handover.',
    description:
      'Delays often happen at the very last step—confusion over payment or uncoordinated handoffs. RABEE equips field drivers with instant barcode payment verification so every doorstep delivery finishes quickly, politely, and accurately.',
    scopeNote: 'Doorstep verification · Zero handover friction',
    highlights: [
      'Instant driver barcode payment check before handover',
      'Trained, uniformed couriers at every doorstep',
      'Clear handover records for sender peace of mind',
    ],
    image: SITE_IMAGES.vanReady,
    imageAlt: 'RABEE van with its rear doors open, stacked with RABEE parcels',
  },
];

export const CORE_VALUES: ValueItem[] = [
  {
    id: 'punctuality',
    title: 'Punctuality First',
    description:
      'When we give a delivery commitment, we organize our routes, vehicles, and dispatch windows to meet it—because your time is non-negotiable.',
  },
  {
    id: 'doorstep-respect',
    title: 'Doorstep Respect',
    description:
      'Every handover reflects both RABEE and the sender. Our couriers arrive courteous, presentable, and ready to deliver straight to your door.',
  },
  {
    id: 'stewardship',
    title: 'Careful Parcel Stewardship',
    description:
      'Speed never comes at the expense of package safety. Proper loading and secure transit keep contents intact from pickup to arrival.',
  },
  {
    id: 'accountability',
    title: 'Clear Accountability',
    description:
      'From intake scanning to driver payment verification at delivery, every consignment follows a transparent chain of custody.',
  },
];

export interface CareerOpening {
  id: string;
  index: string;
  title: string;
  headline: string;
  department: string;
  employmentType: string;
  location: string;
  whatsappDisplay: string;
  whatsappHref: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  /** Short at-a-glance facts shown as chips (keep to 3-5, each a few words). */
  facts: string[];
  /** Optional. Add only once the client confirms it, e.g. 'From Rs 18,000 / month'. */
  pay?: string;
  posterImage?: string;
  posterDownload?: string;
  posterAlt?: string;
}

/** General recruitment contact (WhatsApp-first). */
export const CAREERS_CONTACT = {
  whatsappDisplay: '5253 2191',
  whatsappHref:
    'https://wa.me/23052532191?text=Hello%20RABEE%2C%20I%20would%20like%20to%20ask%20about%20job%20opportunities.',
  telHref: 'tel:+23052532191',
} as const;

/** Shown in the 'Life at RABEE' band. Wording follows the client's own recruitment poster. */
export const CAREER_HIGHLIGHTS = [
  { id: 'coverage', title: 'Nationwide coverage', detail: 'Routes across the whole island, coast to highlands.' },
  { id: 'reliable', title: 'Fast & reliable', detail: 'Punctual dispatch and on-time doorstep handovers.' },
  { id: 'secure', title: 'Safe & secure deliveries', detail: 'Every parcel protected from pickup to doorstep.' },
  { id: 'team', title: 'A team that delivers', detail: 'Work alongside coordinators and riders who back each other.' },
] as const;

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: 'delivery-rider',
    index: '01',
    title: 'Delivery Rider',
    headline: 'Riders for Delivery Across Mauritius',
    department: 'Field Operations',
    employmentType: 'FulL-TIME / PART-TIME',
    location: 'Island-Wide, Mauritius',
    whatsappDisplay: '5253 2191',
    whatsappHref:
      'https://wa.me/23052532191?text=Hello%20RABEE%2C%20I%20would%20like%20to%20apply%20for%20the%20Delivery%20Rider%20position.',
    summary:
      "Join Mauritius's leading delivery company—pioneer in door-to-door parcel delivery across the island. We are hiring dependable delivery riders ready to collect parcels quickly and complete courteous doorstep handovers on schedule.",
    responsibilities: [
      'Collect and deliver parcels accurately directly to customer doors across assigned Mauritius routes',
      'Maintain punctual dispatch times and protect parcel condition throughout transit',
      'Verify parcel payment readiness on arrival using the mobile RABEE Driver Portal',
      'Communicate politely and clearly with recipients and RABEE dispatch coordinators',
    ],
    requirements: [
      'Valid Mauritian motorcycle or light-vehicle driving licence with a clean safety record',
      'Good knowledge of regional roads, towns, and residential areas across Mauritius',
      'Android or iOS smartphone for route coordination and barcode payment scanning',
      'Punctual, trustworthy, and courteous attitude at every doorstep interaction',
    ],
    facts: [
      'Full-time/ Part-time',
      'Island-wide routes',
      'Motorcycle or light-vehicle licence',
      'Smartphone needed',
    ],
    posterImage: SITE_IMAGES.careersRiderPoster,
    posterDownload: SITE_IMAGES.careersRiderPosterDownload,
    posterAlt:
      'RABEE LTD recruitment poster: Riders for Delivery Across Mauritius, WhatsApp 52532191',
  },
];

export const CONTACT_DETAILS = {
  officeLabel: 'Head Office',
  addressLines: ['Phoenix, Highlands', 'Mauritius'],
  phoneDisplay: '52532191',
  telHref: 'tel:+23052532191',
  whatsappHref: 'https://wa.me/23052532191',
  email: 'enquiries@rabeeltd.com',
  emailHref: 'mailto:enquiries@rabeeltd.com',
  hoursDisplay: 'Monday – Saturday, 24 HOURS',
  notice:
    'Reach our dispatch coordinators directly by phone or email for pickups, business accounts, and parcel support across Mauritius.',
} as const;

export const CONTACT_PLACEHOLDERS = {
  officeLabel: CONTACT_DETAILS.officeLabel,
  addressLines: CONTACT_DETAILS.addressLines,
  phonePlaceholder: CONTACT_DETAILS.phoneDisplay,
  emailPlaceholder: CONTACT_DETAILS.email,
  hoursPlaceholder: CONTACT_DETAILS.hoursDisplay,
  notice: CONTACT_DETAILS.notice,
} as const;
