// Content for the Yellow Planners site.
// Photos come from the Yellow Planners Flickr albums and live in /public/images/yp/.

export const PHONE_DISPLAY = '+91 80995 51438';
export const PHONE_TEL = '+918099551438';
export const WHATSAPP_NUMBER = '918099551438';
export const EMAIL = 'hello@yellowplanners.in';
export const ADDRESS =
  '4th Floor, 1-64/K/2, Opp. Kakatiya Hills Arch, Kavuri Hills Phase 3, Madhapur Rd, Jubilee Hills, Hyderabad, Telangana 500033';
export const INSTAGRAM = 'https://www.instagram.com/yellowplanners';
export const FACEBOOK = 'https://www.facebook.com/yellowplanners';
export const FLICKR = 'https://www.flickr.com/people/191699129@N02/';

export const img = (file) => `/images/yp/${file}`;

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Weddings', to: '/weddings' },
  { label: 'What We Plan', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

// Full-screen photos at the top of the home page. `focus` keeps the couple in frame.
export const HERO_SLIDES = [
  { src: img('esha-kartik-wedding-2.jpg'), focus: 'center 15%', alt: 'Esha and Kartik on their white floral stage' },
  { src: img('hasitha-nehal-wedding-5.jpg'), focus: 'center 45%', alt: 'Hasitha and Nehal in front of a carved gold stage' },
  { src: img('sukhman-vaishnav-wedding-2.jpg'), focus: 'center 75%', alt: 'Sukhman and Vaishnav under falling rose petals' },
];

// Couples ("wedding stories"). Photos are listed in the order they appear on the story page.
export const COUPLES = [
  {
    slug: 'esha-kartik',
    names: ['Esha', 'Kartik'],
    when: 'February 2025',
    events: 'Haldi · Mehendi · Sangeet · Sufi Night · Wedding',
    cover: 'esha-kartik-wedding-2.jpg',
    focus: 'center 15%',
    blurb:
      'A white-and-blush wedding of hanging florals, a vintage car arrival and a sky full of sparklers for the first dance.',
    photos: [2, 1, 3, 4, 5, 6, 7, 8].map((n) => `esha-kartik-wedding-${n}.jpg`),
  },
  {
    slug: 'hasitha-nehal',
    names: ['Hasitha', 'Nehal'],
    when: 'January 2025',
    events: 'Haldi · Mehendi · Pellikuthuru · Sangeet · Wedding',
    cover: 'hasitha-nehal-wedding-5.jpg',
    focus: 'center 45%',
    blurb:
      'Temple-inspired gold carvings, thousands of jasmine strands and a ceremony rooted in tradition from the first ritual to the last.',
    photos: [5, 3, 4, 2, 7, 8, 1, 6].map((n) => `hasitha-nehal-wedding-${n}.jpg`),
  },
  {
    slug: 'sukhman-vaishnav',
    names: ['Sukhman', 'Vaishnav'],
    when: 'February 2025',
    events: 'Mehendi · Wedding',
    cover: 'sukhman-vaishnav-wedding-2.jpg',
    focus: 'center 75%',
    blurb:
      'Red roses and ivory pavilions, a bride carried in under a floral canopy, and a pheras moment showered in petals.',
    photos: [2, 1, 4, 5, 3, 6, 8, 7].map((n) => `sukhman-vaishnav-wedding-${n}.jpg`),
  },
  {
    slug: 'meghna-preetham',
    names: ['Meghna', 'Preetham'],
    when: 'February 2024',
    events: 'Haldi · Mehendi · Sangeet · Wedding',
    cover: 'meghna-preetham-wedding-1.jpg',
    focus: 'center 50%',
    blurb:
      'A daylight garden wedding in blush pink and ivory, with flower-strung aisles and a carved white mandap.',
    photos: [1, 7, 3, 5, 4, 6, 2, 8].map((n) => `meghna-preetham-wedding-${n}.jpg`),
  },
  {
    slug: 'meena-gagan',
    names: ['Meena', 'Gagan'],
    when: 'February 2024',
    events: 'Wedding',
    cover: 'meena-gagan-wedding-4.jpg',
    focus: 'center 50%',
    blurb:
      'A gilded temple mandap wrapped in pink and green garlands, with lotus details and marigold yellow at every turn.',
    photos: [4, 5, 1, 2, 3, 6, 7, 8].map((n) => `meena-gagan-wedding-${n}.jpg`),
  },
  {
    slug: 'shravya-praneeth',
    names: ['Shravya', 'Praneeth'],
    when: 'May 2025',
    events: 'Engagement · Sangeet',
    cover: 'shravya-praneeth-sangeet-1.jpg',
    focus: 'center 40%',
    blurb:
      'A monochrome Sangeet of neon line-art, crystal candelabras and a stage built for the dance floor.',
    photos: [1, 2, 3, 4, 5].map((n) => `shravya-praneeth-sangeet-${n}.jpg`),
  },
];

// "What we plan": image tiles that explain the business at a glance.
export const SERVICES = [
  {
    key: 'weddings',
    title: 'Weddings',
    short: 'End-to-end planning',
    img: img('meena-gagan-wedding-4.jpg'),
    text: 'From the first venue visit to the last guest leaving, we plan, design and run every ritual of your wedding so your family can simply be present.',
    points: ['Venue scouting & budgeting', 'Ritual & timeline planning', 'Vendor management', 'On-ground coordination'],
  },
  {
    key: 'decor',
    title: 'Décor & Design',
    short: 'Mandaps, stages, florals',
    img: img('meghna-preetham-wedding-7.jpg'),
    text: 'Concept, colour story and craftsmanship: mandaps, stages, floral aisles, lighting and the small details your guests take photos of.',
    points: ['Theme & mood boards', 'Mandap & stage design', 'Florals & lighting', 'Signage & styling'],
  },
  {
    key: 'celebrations',
    title: 'Haldi · Mehendi · Sangeet',
    short: 'Pre-wedding celebrations',
    img: img('shravya-praneeth-sangeet-3.jpg'),
    text: 'Each pre-wedding function gets its own look and mood, from a sunny haldi to a Sangeet built for the dance floor.',
    points: ['Function-wise themes', 'Entertainment & artists', 'Choreography support', 'Fun installations'],
  },
  {
    key: 'destination',
    title: 'Destination Weddings',
    short: 'Hyderabad, Goa, Udaipur & beyond',
    img: img('esha-kartik-wedding-7.jpg'),
    text: 'Resorts, palaces and open lawns. We handle travel, stays and logistics so a wedding away from home feels effortless.',
    points: ['Venue & city shortlists', 'Guest travel & stays', 'Hospitality desks', 'Local vendor teams'],
  },
  {
    key: 'hospitality',
    title: 'Hospitality & Guests',
    short: 'Every guest looked after',
    img: img('sukhman-vaishnav-wedding-3.jpg'),
    text: 'Seating, dining, welcome hampers and return favours: hosting that makes every guest feel like family.',
    points: ['Guest management', 'Dining & table styling', 'Welcome kits & favours', 'RSVP tracking'],
  },
  {
    key: 'social',
    title: 'Social & Corporate',
    short: 'Milestones and brand events',
    img: img('meena-gagan-wedding-6.jpg'),
    text: 'Engagements, anniversaries, birthdays, house-warmings and corporate evenings, designed with the same eye for detail.',
    points: ['Engagements & anniversaries', 'Birthdays & milestones', 'Corporate galas', 'Product launches'],
  },
];

// Photo mosaic on the home page (wide, medium, tall mix).
export const MOSAIC = [
  { src: img('esha-kartik-wedding-3.jpg'), label: 'Grand arrivals', size: 'm' },
  { src: img('meghna-preetham-wedding-7.jpg'), label: 'Floral aisles', size: 'l' },
  { src: img('sukhman-vaishnav-wedding-2.jpg'), label: 'Pheras', size: 'm' },
  { src: img('meena-gagan-wedding-1.jpg'), label: 'Details in yellow', size: 'l' },
  { src: img('shravya-praneeth-sangeet-1.jpg'), label: 'Sangeet nights', size: 's' },
  { src: img('hasitha-nehal-wedding-3.jpg'), label: 'Jasmine & gold', size: 'm' },
];

// Décor carousel on the home page.
export const DECOR_CAROUSEL = [
  { src: img('meena-gagan-wedding-5.jpg'), label: 'Temple mandap' },
  { src: img('meghna-preetham-wedding-4.jpg'), label: 'Silver & blooms' },
  { src: img('sukhman-vaishnav-wedding-1.jpg'), label: 'Rose & ivory' },
  { src: img('meena-gagan-wedding-2.jpg'), label: 'Sacred corners' },
  { src: img('shravya-praneeth-sangeet-3.jpg'), label: 'Statement installs' },
  { src: img('meghna-preetham-wedding-6.jpg'), label: 'Garden florals' },
  { src: img('hasitha-nehal-wedding-4.jpg'), label: 'Lit in gold' },
  { src: img('meghna-preetham-wedding-3.jpg'), label: 'Floral canopies' },
];

// Yellow band: signature décor elements.
export const SIGNATURES = [
  { src: img('sukhman-vaishnav-wedding-4.jpg'), title: 'Mandaps' },
  { src: img('meghna-preetham-wedding-7.jpg'), title: 'Floral Aisles' },
  { src: img('shravya-praneeth-sangeet-2.jpg'), title: 'Stage & Light' },
  { src: img('sukhman-vaishnav-wedding-3.jpg'), title: 'Table Styling' },
  { src: img('sukhman-vaishnav-wedding-8.jpg'), title: 'Grand Entries' },
];

export const STATS = [
  { value: '13+', label: 'Years' },
  { value: '1000+', label: 'Celebrations' },
  { value: '200+', label: 'Venue partners' },
  { value: '4.9/5', label: 'Client rating' },
];

export const EVENT_TYPES = [
  'Wedding',
  'Engagement',
  'Haldi / Mehendi / Sangeet',
  'Destination wedding',
  'Birthday / Anniversary',
  'Corporate event',
  'Other',
];

// Pages whose first section is a full-screen photo (the header sits transparent over it).
export const HERO_PAGES = ['/', '/contact'];

// Full-screen menu: plain links, or groups that open to show their sub-links.
// Links shown across the top of the header on larger screens, in this order.
export const HEADER_NAV = [
  { label: 'About Us', to: '/about' },
  { label: 'Portfolio', to: '/weddings' },
  { label: 'What We Plan', to: '/services' },
  { label: 'Services', to: '/contact#offerings' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Careers', to: '/careers' },
];
export const HEADER_CTA = { label: 'Plan Your Wedding', to: '/contact#enquire' };

export const MENU = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    children: [
      { label: 'About Yellow Planners', to: '/about' },
      { label: 'Our Team', to: '/about#team' },
      { label: 'How We Work', to: '/about#how-we-work' },
    ],
  },
  {
    label: 'Portfolio',
    children: [
      { label: 'All Love Stories', to: '/weddings' },
      ...COUPLES.slice(0, 4).map((c) => ({ label: c.names.join(' & '), to: `/weddings/${c.slug}` })),
    ],
  },
  {
    label: 'What We Plan',
    children: SERVICES.map((s) => ({ label: s.title, to: `/services#${s.key}` })),
  },
  {
    label: 'Services',
    children: [
      { label: 'Offerings', to: '/contact#offerings' },
      { label: 'FAQs', to: '/contact#faqs' },
    ],
  },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Careers', to: '/careers' },
  { label: 'Plan Your Wedding', to: '/contact#enquire' },
];

// Client testimonials, word for word from the notes couples sent us (from the original site).
const TESTIMONIAL_NOTES = [
  {
    img: '/images/review-1.png',
    name: 'Esha and Karthik',
    stars: 5,
    text: 'Hey!\nFirstly I wanted to thank you Harika for everything you and your team have done to make my vision become reality! I loved every small detail you incorporated and loved all t...',
    fullText: `Hey!
Firstly I wanted to thank you Harika for everything you and your team have done to make my vision become reality! I loved every small detail you incorporated and loved all the elephants in the decor!! You really did an amazing job.`
  },
  {
    img: '/images/review-2.png',
    name: 'Hasitha and Nehal',
    stars: 4,
    text: 'Thank you so much Yellow planners team ❤️ Each and every single person here put all the effort they could to make the last weekend as amazing it was. Everyone loved all the arrangements at the venue an......',
    fullText: `Thank you so much Yellow planners team ✨\u2665

Each and every single person here put all the effort they could to make the last weekend as amazing it was ✨
Everyone loved all the arrangements at the venue and the events

Yamini, I haven’t seen a person as prompt as you in any of the follow ups or requests we had – thanks for all the support and the effort 🤍

Pooja, I don’t think anyone could incorporate all the 20000 inputs all of us had in a better way and with no complaints as you did – I am sure it was not easy but we never heard a no from you for any of our requests at any time of the day or night that we made – couldn’t have found a better designer for this event that could handle all of us as well as you did 😊🌝
Kudos to you ✨

Harika, we literally made our pellikuthru and pellikodudku mood boards in 5 days before the event and the left the most of it to you to design and the decor came out beautifully ♥️ you are one person who I saw up close at home during the execution part of it – it’s not a easy job 😅

To be on your feet the whole time and still have that smile ain’t so easy. Thanks for helping with everything and taking up the whole responsibility of our home decor ✨

Last but not the least Vineeth and Phani you guys are the absolute best ♥️
The amount of time and care you catered to us in the last 2 months is insane – again, I don’t think any other planner would have done the same that you have done for us

I am glad we found friends as well in this process.
Thank you for accommodating every request we had and making the last weekend an absolute banger

Every compliment we got about the whole event being a banger goes to Yellow planners team

Please convey my thanks to Pavan as well and every other person involved in our wedding ♥️`
  },
  {
    img: '/images/review-3.png',
    name: 'Meghna and Preetam',
    stars: 5,
    text: 'We cannot express enough how thrilled we are with the wedding planning services provided. From the very beginning, your team went above and beyond to ensure our dream wedding came to life. Their dedica......',
    fullText: `We cannot express enough how thrilled we are with the wedding planning services provided.

From the very beginning, your team went above and beyond to ensure our dream wedding came to life. Their dedication and attention to detail were evident in every step of the process.

We started by discussing mood boards, where they took the time to understand my vision and preferences thoroughly. They were incredibly patient, revising and refining the boards until everything was just right. Their expertise in translating these concepts into a cohesive plan was remarkable.

The final output exceeded all our expectations. Not only did they deliver everything outlined on the mood board, but they also added unexpected and delightful touches that made the day truly special. Their commitment to excellence and their ability to bring our vision to reality was nothing short of spectacular.

Thank you, yellow planners, for making our wedding day as magical as we had always dreamed.`
  },
];
const TESTIMONIAL_SLUGS = ['esha-kartik', 'hasitha-nehal', 'meghna-preetham'];
export const TESTIMONIALS = TESTIMONIAL_NOTES.map((t, i) => ({
  name: t.name,
  stars: t.stars,
  text: t.fullText,
  slug: TESTIMONIAL_SLUGS[i],
  photo: t.img,
}));
