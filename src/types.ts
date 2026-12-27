export type AppRoute = 'home' | 'booking' | 'admin';

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export type ServiceIconKey =
  | 'content_cut'
  | 'palette'
  | 'spa'
  | 'auto_awesome'
  | 'diamond'
  | 'face_retouching_natural'
  | 'brush'
  | 'celebration'
  | 'event_note'
  | 'groups'
  | 'verified';

export interface ServiceItem {
  id: string;
  name: string;
  icon: ServiceIconKey;
  desc: string;
  active: boolean;
}

export interface StudioSettings {
  openingHours: string;
  blockedDates: string[];
  slots: string[];
}

export interface AppointmentRecord {
  ref: string;
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt?: string;
}

export interface EditorialServiceCard {
  id: string;
  title: string;
  bookingName: string;
  detailKey: string;
  description: string;
  detailDescription: string;
  imageUrl: string;
  imageAlt: string;
  colSpan: string;
  aspectClass: string;
}

export interface GalleryItem {
  id: string;
  label: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  aspectClass: string;
  offsetClass?: string;
}
