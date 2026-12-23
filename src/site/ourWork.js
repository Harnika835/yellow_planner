import birthdaysIcon from '../assets/birthdays.png';
import housewarmingIcon from '../assets/housewarming.png';
import destinationIcon from '../assets/destination.png';
import anniversaryIcon from '../assets/anniversary.png';

// "Our Work" section text and tabs, from the original portfolio page.
export const OUR_WORK = {
  label: 'Our Work',
  title: "Celebrations We've Brought To Life",
  text: "Explore a collection of thoughtfully planned events, each crafted to reflect our clients' unique stories and vision.",
};

export const WORK_TABS = [
  { key: 'weddings', label: 'Weddings', icon: '/images/p-icon-weddings.png' },
  { key: 'corporate', label: 'Corporate Events', icon: '/images/p-icon-corporate.png' },
];

export const WORK_MORE = { label: 'More', icon: '/images/p-icon-more.png' };
export const WORK_MORE_ITEMS = [
  { key: 'birthdays', label: 'Birthdays', icon: birthdaysIcon },
  { key: 'housewarming', label: 'Housewarming', icon: housewarmingIcon },
  { key: 'destination', label: 'Destination', icon: destinationIcon },
  { key: 'anniversary', label: 'Anniversary', icon: anniversaryIcon },
];

export const workLabel = (key) =>
  [...WORK_TABS, ...WORK_MORE_ITEMS].find((t) => t.key === key)?.label || '';
