export interface NavItem {
  label: string;
  href: string;
  isPrimaryService?: boolean;
}

export const mainNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Invisible Grills", href: "/invisible-grills", isPrimaryService: true },
  { label: "Sports Nets", href: "/sports-nets", isPrimaryService: true },
  { label: "Safety Nets", href: "/safety-nets" },
  { label: "Cloth Drying Hangers", href: "/cloth-drying-hangers" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const desktopHeaderNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Invisible Grills", href: "/invisible-grills", isPrimaryService: true },
  { label: "Sports Nets", href: "/sports-nets", isPrimaryService: true },
  { label: "Safety Nets", href: "/safety-nets" },
  { label: "Cloth Drying Hangers", href: "/cloth-drying-hangers" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
];

export const footerServiceLinks: NavItem[] = [
  { label: "Invisible Grills", href: "/invisible-grills" },
  { label: "Sports Nets", href: "/sports-nets" },
  { label: "Safety Nets", href: "/safety-nets" },
  { label: "Cloth Drying Hangers", href: "/cloth-drying-hangers" },
];
