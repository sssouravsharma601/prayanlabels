export const site = {
  name: 'Prayan Labels & Craft',
  short: 'Prayan Labels',
  url: 'https://prayanlabels.com',
  phone: '+919780333055',
  phoneDisplay: '+91 97803 33055',
  whatsapp: '919780333055',
  email: 'gaurav@prayanlabels.com',
  formspree: 'https://formspree.io/f/xgoqnqeq',
  address: {
    street: 'New Heera Nagar, Kakowal Road',
    city: 'Ludhiana',
    region: 'Punjab',
    postalCode: '141008',
    country: 'IN',
  },
  geo: { lat: 30.901, lng: 75.8573 },
  hours: { days: 'Mon – Sat', open: '09:00', close: '19:00', display: '9:00 AM – 7:00 PM' },
  stats: [
    { value: '10+', label: 'Years manufacturing' },
    { value: '100+', label: 'Brand clients' },
    { value: '48h', label: 'Sample turnaround' },
    { value: '100%', label: 'Made in-house' },
  ],
};

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: '/products', label: 'Products' },
  { href: '/gallery', label: 'Finishes' },
  { href: '/guides', label: 'Guides' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
