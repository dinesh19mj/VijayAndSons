export type ServiceSlug =
  | "invisible-grills"
  | "sports-nets"
  | "safety-nets"
  | "cloth-drying-hangers";

export type ServiceOptionValue =
  | "Invisible Grills"
  | "Sports Nets"
  | "Safety Nets"
  | "Cloth Drying Hangers"
  | "Other Requirements";

export type ContactPreference = "Phone Call" | "WhatsApp" | "Email";

export interface EnquiryPayload {
  name: string;
  mobile: string;
  email?: string;
  serviceType: ServiceOptionValue;
  location: string;
  propertyType: string;
  installationArea?: string;
  message?: string;
  contactPreference: ContactPreference;
}

export interface EnquiryResponse {
  success: boolean;
  referenceId?: string;
  message: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  priority: "primary" | "secondary";
  tagline: string;
  description: string;
  heroHeadline: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  whatsappMessage: string;
  features: string[];
  applications: {
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: ServiceOptionValue;
  categorySlug: ServiceSlug;
  caption: string;
  installationType: string;
  image: string;
  alt: string;
  isDemonstration: boolean;
  aspect?: "tall" | "wide" | "standard";
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  serviceCategory: ServiceOptionValue;
  reviewText: string;
  rating?: number;
  location?: string;
  verified: boolean;
}
