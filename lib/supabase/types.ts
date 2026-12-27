export type ServiceRecord = {
  id: number;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  short_description: string;
  description: string;
  badge: string | null;
  features: string[];
  starting_price: number;
  price_unit: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
};

export type GalleryItemRecord = {
  id: number;
  title: string;
  category: string;
  description: string;
  machine_spec: string | null;
  badge: string | null;
  image_url: string;
  sort_order: number;
  is_featured: boolean;
};

export type BookingInsert = {
  booking_ref: string;
  full_name: string;
  phone: string;
  vehicle: string;
  engine_type: string;
  service_slug: string;
  service_title: string;
  preferred_date: string;
  preferred_time: string;
  vehicle_registration: string | null;
  notes: string | null;
  status: "pending";
};

export type ContactMessageInsert = {
  full_name: string;
  phone: string;
  email: string | null;
  subject: string;
  message: string;
  status: "unread";
};
