// V2 of the Yellow Planners site. Content (text, services, couples, stats) is shared with V1
// through ../site/data.js so both versions say exactly the same thing.
import { SERVICES, img } from '../site/data';

export const V = '/v2';
export const to = (path = '') => `${V}${path}`;

// Main menu. Each entry has a photo shown beside the full-screen menu on hover.
// Main links, in header order (Home and Contact are used in the mobile menu and footer).
export const NAV = [
  { label: 'Home', to: to('') },
  { label: 'About Us', to: to('/about') },
  { label: 'Portfolio', to: to('/weddings') },
  { label: 'What We Plan', to: to('/services') },
  { label: 'Services', to: to('/contact#offerings') },
  { label: 'Gallery', to: to('/gallery') },
  { label: 'Careers', to: to('/careers') },
  { label: 'Contact', to: to('/contact') },
];

// Photo for each service in V2, matched to what the service is about.
const SERVICE_PHOTOS = {
  weddings: { src: img('meena-gagan-wedding-4.jpg'), focus: 'center 55%', alt: 'Gilded temple mandap with pink and green garlands at Meena and Gagan’s wedding' },
  decor: { src: img('meghna-preetham-wedding-7.jpg'), focus: 'center', alt: 'Flower-strung aisle leading to a carved white mandap' },
  celebrations: { src: img('esha-kartik-haldi-3.jpg'), focus: 'center 35%', alt: 'Esha and Kartik laughing under a shower of petals at their haldi' },
  destination: { src: img('esha-kartik-wedding-7.jpg'), focus: 'center', alt: 'Open-air wedding venue styled by Yellow Planners' },
  hospitality: { src: img('sukhman-vaishnav-wedding-3.jpg'), focus: 'center', alt: 'Red rose centrepiece and styled guest table' },
  social: { src: img('manisha-vishal-engagement-1.jpg'), focus: 'center', alt: 'Pink floral arches and pillars at Manisha and Vishal’s engagement' },
};

export const SERVICES_V2 = SERVICES.map((s) => ({ ...s, photo: SERVICE_PHOTOS[s.key] }));

export const pad2 = (n) => String(n).padStart(2, '0');
