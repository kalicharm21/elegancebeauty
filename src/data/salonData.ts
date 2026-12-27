import { AppointmentRecord, EditorialServiceCard, GalleryItem, ServiceItem, StudioSettings } from '../types';

export const STORAGE_KEYS = {
  APPOINTMENTS: 'elegance_appointments_v1',
  SETTINGS: 'elegance_studio_settings_v1',
  SERVICES: 'elegance_studio_services_v1',
  AUTH: 'elegance_admin_authed_v1',
} as const;

export const ADMIN_PASSCODE = 'ELEGANCE2026';

export const SALON_IMAGES = {
  heroSalon:
    'https://lh3.googleusercontent.com/aida/ALJJyrAE89Hwv0fy0fdXa21S24jx4e3oG0ToaW0GqgOxBzLrVfY-t8YNc-qJ30afw6BCkQ-pjedh58zRiM3Ayp0T1gLydyp45WixWY8sADenLTRodAV3iF2hoO3K9lJiajRQSj2No3d3ZIkjjvwBWW3mOe0HT3BARLwhiY3a6YUvl5ymglTgKhirDBAHfd_MnaQXFiSl1xDIycjLRl82qFsq43hl-pJkr_KBYvY69s-ghLrMpkevsKJ9j-GRWrOQSYjW',
  introSalon:
    'https://lh3.googleusercontent.com/aida/ALJJyrAVyaC1HlViH1x1Rmv-e4LX3eIMWQ81c4ZYBNjh3HEN5L1WAXHe2H02IshWhezUlZDrtRdMzvLRLjiFGZg56E9249lQ2z05h13jV1-3g5V9hTC0FTnboWA8zY4LCQGfH2-9NgUdfO_CKEue2eOjdp4IabQI_CHDjHb2sSPe9QKzszXm_oCqY0k-60pDdVLeWrXJWKrPWAcDClI5zcA5sCWaDNrhnugAwwefKN2sWimzeUY4W2PiICBaaL60mPFiUg',
  hairStyling:
    'https://lh3.googleusercontent.com/aida/ALJJyrBIQ8T1zZ9xtlnLTEdLRDobIrcEDgFV_jTIb_LbTB7YDDmNbQMhxOrKlHshkGGgfu1CezMZPV-W3HgK-JcthQoEI1_JunbbBGjEM6cuoNiWb_kIPHmO7iN09Xx9T7MaKSfg22MmPn3GwfWzlWA_I-cs5DRaPQpyyLdNXo3BibZBieqM1lsG230k7rRqLAc-Qlki-23Qc09em7gSF1Aa-Xb1hlyQLh0m3PiuUZl94AZoiGaX0iFH39-B9JcxlRpe0Q',
  hairColoring:
    'https://lh3.googleusercontent.com/aida/ALJJyrDZHPe1s4UHOExQyGYbY6d6D2iE7bOcuHmmV3VJmLyvc6i1ZJu6FM8rGaCx_BcL2oB0XXe6OtaeGsAinRrMuDyNMZVYEBQI588MNsC2fpJSMGwL1LnJFRioLiZ7OwfegfMSp-8tiwlXGwOU7xh-yZss0FPBVa9W9l06I6nnkmjBsR5tgV57hBl5foePEAB9MJvDXgeN15cgHI2j5QpeTE_f9NWkbjsmS8Hz_LBSSeBpUj1pd8eEkHPrV3Cno3De3w',
  hairTreatment:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1zyApHgOPqow2Py8XI0wmtb1r1j8NoIuIf5tyZFE8UeqYl7fFVJteOfZeUYmG5wDsvL6DUBxC_Pxx7iU6TIO4tI9NWvgpE2w0D42P7k3qNOeBmNRZul4UQ7buKSsSk_7rBpoBurR2gUAfkz7y4f-Fhy4EdfEVlJq__7x4C4wxMwzXbbx_FN22aQY0ljdbqyPj4xEhjMKav83KkUVBR1y5ZX3qr7JG1UcpQkREy4G0w4eJBvQEhg_gFpaCAIFbV_Kd',
  bridalMakeup:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9JhlgUXnsX7aZA3a_FNzIho7Pq9-KjW_2z1R9YrTXNJ8ZYmvRV7mwmknJN8O-9EpggPjU0g7i-aQ03fwGbuu8hti98Z_6x60MasJM7q__7OvuKEwj9XwrMo-YjzMUAAj2jdfdaDAo7cIE7EOj4xfJ0n8Q5BSBZEyyJoUBR0AXLEkdFhRBMmeN-WyslEml_nPF1zhyrGUtK25KbtBiZt-rQOXEWBaBgyC9O6BhdMTspKl2uHJtp61SnaTTIlKkgg',
  preBridal:
    'https://lh3.googleusercontent.com/aida/ALJJyrBzNcW9e8dnDRrkU8OB7vadXnELyYV3ld-9lgaJO8A4c3uyvnkPZ_vA3bjq41qGBx25o3XLWjreXIYIQursS8waA0UKEmrPwjE_7a9zs4gLc5DqjH-9_2WTo0HcSNBltr3IH1KX7Vg-XbWpv9Y1tMdtyYQM39uU1pcr3v9rhgkgPNbI9O0qkU1A2HByYEfSryKjKiNqG2po0FDzHyY4F4LBQIfbX1z4igT7Ef1ng5Ex1RKGLPCGTmDCCXcB7g',
  facialSkincare:
    'https://lh3.googleusercontent.com/aida/ALJJyrBL63PL-1uHnDq1edLnzeKgV9aAUsbw1I6nDP4LhpDM3EK6VA6UiRE1IDpuNOYqqkZhOarJ8V9JzdGXlQXMTA5-5T-vqsYHUS6af2LSWsN-uGeuTDm5pXtIeh_12LqN_3Z1KIa9mYx8vKOOA11uD6sKmSsS2mvXqEhzW74bOHky3n7fg2OGHDV6_UhmRKev4iShxKa1KxsU-MxAus71v7o5EECISYNVds_wD_xh7Db6q9iUaYBBuv6mg-A5n2XZmedm_g',
  bridalFeature:
    'https://lh3.googleusercontent.com/aida/ALJJyrA86NsEXZQgCcVM4WxasrYqpDq2HAkAxpyEW6vaTeVvJ0LOeNMxKXJgZyV26eNqF9RjOAslzVpacwhS87CpxBg4N11gsJ5K5AUYu-2xkwOdg7DFXkiVs3IIa8RU9GLA7vzLnis-xpI5U0cCZkLDrOzkk6ONuObnvhfkNIS8Nx5nzUAZStd-cOUPCYXycZmbGgYzoec5JU-dTCecXcWj15Mx8aXiYNQv50dn6fA28ZbGPeehuDPEqVeYxq5lAykijT0MFKMu',
} as const;

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'haircut-styling',
    name: 'Haircut & Styling',
    icon: 'content_cut',
    desc: 'Precision cuts, blow-dries, and sculpted occasion styling.',
    active: true,
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    icon: 'palette',
    desc: 'Dimensional highlights, balayage, and rich root-to-tip colour.',
    active: true,
  },
  {
    id: 'hair-treatments',
    name: 'Hair Treatments',
    icon: 'spa',
    desc: 'Restorative keratin, smoothening, and deep scalp nourishment.',
    active: true,
  },
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    icon: 'auto_awesome',
    desc: 'Luminous bridal artistry tailored to your ceremony lighting.',
    active: true,
  },
  {
    id: 'pre-bridal',
    name: 'Pre-Bridal Packages',
    icon: 'diamond',
    desc: 'Curated facials, body polishing, and hair rituals before your wedding.',
    active: true,
  },
  {
    id: 'facials-skincare',
    name: 'Facials & Skincare',
    icon: 'face_retouching_natural',
    desc: 'Calm, barrier-restoring facials for balanced radiance.',
    active: true,
  },
  {
    id: 'other-services',
    name: 'Other Services',
    icon: 'brush',
    desc: 'Unisex grooming, express touch-ups, or custom consultations.',
    active: true,
  },
];

export const DEFAULT_SETTINGS: StudioSettings = {
  openingHours: '10:30 AM – 8:00 PM (Mon – Sun)',
  blockedDates: [],
  slots: ['10:30 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM', '07:00 PM'],
};

export function getDefaultAppointments(): AppointmentRecord[] {
  return [
    {
      ref: 'ELG-482910',
      service: 'Bridal Makeup',
      date: new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
      time: '11:30 AM',
      name: 'Client Inquiry (Sample)',
      phone: '+91 98XXX XXXXX',
      notes: 'Bridal consultation & trial look discussion',
      status: 'Pending',
    },
    {
      ref: 'ELG-319044',
      service: 'Hair Treatments',
      date: new Date(Date.now() + 86400000 * 5).toISOString().slice(0, 10),
      time: '02:30 PM',
      name: 'Studio Guest (Sample)',
      phone: '+91 97XXX XXXXX',
      notes: 'Restorative hair spa consultation',
      status: 'Confirmed',
    },
  ];
}

export const EDITORIAL_SERVICES: EditorialServiceCard[] = [
  {
    id: 'haircuts-styling',
    title: 'Haircuts & Styling',
    bookingName: 'Haircut & Styling',
    detailKey: 'Haircuts & Styling',
    description:
      'Precision cuts, glossy blowouts, and occasion styling tailored to your natural texture and facial structure.',
    detailDescription:
      'Precision haircuts, dimensional colour, glossy blow-dries, and sculpted occasion updos tailored to your face shape and hair texture.',
    imageUrl: SALON_IMAGES.hairStyling,
    imageAlt: 'Haircuts and Styling',
    colSpan: 'md:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'hair-coloring',
    title: 'Hair Coloring & Highlights',
    bookingName: 'Hair Coloring',
    detailKey: 'Hair Coloring & Highlights',
    description:
      'Dimensional balayage, soft highlights, and rich global tones formulated to protect hair integrity.',
    detailDescription:
      'Custom-blended highlights, seamless balayage, root touch-ups, and ammonia-free glosses designed to complement your undertone while maintaining shine.',
    imageUrl: SALON_IMAGES.hairColoring,
    imageAlt: 'Hair Coloring and Highlights',
    colSpan: 'md:col-span-5',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'hair-treatments',
    title: 'Hair Treatments',
    bookingName: 'Hair Treatments',
    detailKey: 'Hair Treatments',
    description:
      'Deep repair keratin, smoothening, and scalp nourishment rituals for lasting shine and softness.',
    detailDescription:
      'Restorative keratin, smoothening, and deep scalp nourishment rituals designed to rebuild softness, manageability, and natural shine.',
    imageUrl: SALON_IMAGES.hairTreatment,
    imageAlt: 'Restorative Hair Treatments',
    colSpan: 'md:col-span-5',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    bookingName: 'Bridal Makeup',
    detailKey: 'Bridal Makeup',
    description:
      'Luminous, camera-ready bridal artistry crafted to complement your attire, jewelry, and ceremony lighting.',
    detailDescription:
      'Includes skin prep, customized base and eye artistry, hair styling, and outfit/jewelry draping tailored to your ceremony lighting.',
    imageUrl: SALON_IMAGES.bridalMakeup,
    imageAlt: 'Bridal Makeup artistry',
    colSpan: 'md:col-span-7',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'pre-bridal',
    title: 'Pre-Bridal Packages',
    bookingName: 'Pre-Bridal Packages',
    detailKey: 'Pre-Bridal Packages',
    description:
      'Multi-week skin radiance, body polishing, and restorative hair rituals designed ahead of your wedding festivities.',
    detailDescription:
      'A curated sequence of hydrating facials, body polishing, hair spa, and nail care scheduled across the weeks leading to your wedding.',
    imageUrl: SALON_IMAGES.preBridal,
    imageAlt: 'Pre-Bridal Packages',
    colSpan: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'facials-skincare',
    title: 'Facials & Skincare',
    bookingName: 'Facials & Skincare',
    detailKey: 'Facials & Skincare',
    description:
      'Targeted hydrating facials, de-tanning rituals, and barrier-restoring treatments for clear, balanced skin.',
    detailDescription:
      'Targeted facials, gentle exfoliation, and barrier-calming treatments designed for balanced, luminous skin for both women and men.',
    imageUrl: SALON_IMAGES.facialSkincare,
    imageAlt: 'Facials and Skincare treatment',
    colSpan: 'md:col-span-6',
    aspectClass: 'aspect-[4/3]',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bridal-trans',
    label: 'Bridal Transformations',
    caption: 'Bridal Makeup — Luminous soft-matte finish & warm gold eyes',
    imageUrl: SALON_IMAGES.bridalMakeup,
    imageAlt: 'Editorial Bridal Makeup look',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'hair-makeovers',
    label: 'Hair Makeovers',
    caption: 'Hair Transformations — Glossy restorative keratin & shine',
    imageUrl: SALON_IMAGES.hairTreatment,
    imageAlt: 'Hair transformation and shine treatment',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'hair-color-gal',
    label: 'Hair Coloring',
    caption: 'Hair Coloring — Seamless dimensional highlights & gloss',
    imageUrl: SALON_IMAGES.hairColoring,
    imageAlt: 'Dimensional hair coloring and highlights',
    aspectClass: 'aspect-[3/4]',
    offsetClass: 'md:mt-10',
  },
  {
    id: 'hair-style-gal',
    label: 'Hair Styling',
    caption: 'Hair Styling — Precision texture & effortless movement',
    imageUrl: SALON_IMAGES.hairStyling,
    imageAlt: 'Editorial hair styling',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'beauty-gal',
    label: 'Beauty Treatments',
    caption: 'Beauty Treatments — Calm barrier-restoring facial rituals',
    imageUrl: SALON_IMAGES.facialSkincare,
    imageAlt: 'Skincare facial ritual',
    aspectClass: 'aspect-[4/3]',
  },
];

export const INSTAGRAM_IMAGES = [
  { url: SALON_IMAGES.bridalMakeup, alt: 'The Elegance Makeover Instagram bridal feature' },
  { url: SALON_IMAGES.preBridal, alt: 'The Elegance Makeover Instagram skincare ritual' },
  { url: SALON_IMAGES.hairStyling, alt: 'The Elegance Makeover Instagram hair styling' },
  { url: SALON_IMAGES.introSalon, alt: 'The Elegance Makeover Instagram studio space' },
];

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function formatReadableDate(iso: string): string {
  if (!iso) return 'Select a date';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
