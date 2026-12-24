export const businessConfig = {
  name: "Vijay and Sons",
  shortName: "Vijay & Sons",
  tagline: "Protection That Blends Into Your Space",
  description:
    "Vijay and Sons specializes in modern invisible grills, sports nets, safety nets and cloth drying hanger systems designed for residential, institutional and commercial spaces.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vijayandsons.example.com",

  contact: {
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "",
    workingHours: process.env.NEXT_PUBLIC_WORKING_HOURS || "",
  },

  address: {
    line1: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS_LINE1 || "",
    city: process.env.NEXT_PUBLIC_BUSINESS_CITY || "",
    state: process.env.NEXT_PUBLIC_BUSINESS_STATE || "",
    country: "India",
    postalCode: process.env.NEXT_PUBLIC_BUSINESS_POSTAL_CODE || "",
  },

  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  },

  theme: {
    primary: "#073B35",
    secondary: "#0D7565",
    accent: "#A5E849",
    background: "#F6F8F3",
    surface: "#E4F0E9",
    text: "#243631",
    white: "#FFFFFF",
    muted: "#71817A",
    border: "#DCE6DE",
    footer: "#062E29",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const rawNumber = businessConfig.contact.whatsapp.replace(/[^\d]/g, "");
  const defaultMsg =
    message ||
    "Hello Vijay and Sons, I would like to enquire about your invisible grills, sports nets, or safety solutions.";
  const encoded = encodeURIComponent(defaultMsg);
  if (rawNumber) {
    return `https://wa.me/${rawNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function getPhoneHref(): string {
  const cleaned = businessConfig.contact.phone.replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : "/contact";
}

export function getFormattedAddress(): string | null {
  const parts = [
    businessConfig.address.line1,
    businessConfig.address.city,
    businessConfig.address.state,
    businessConfig.address.postalCode,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : null;
}
