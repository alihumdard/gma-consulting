import {
  Award,
  BadgeCheck,
  Briefcase,
  Calendar,
  Compass,
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  Eye,
  Flag,
  Gem,
  Gift,
  GraduationCap,
  Handshake,
  Layers,
  Lightbulb,
  MapPin,
  Megaphone,
  Mic,
  Package,
  Palette,
  Search,
  Settings,
  Target,
  TrendingUp,
  Users,
  Shirt,
  Coffee,
  ShoppingBag,
  Usb,
  FileText,
  SlidersHorizontal,
  Truck,
  ShieldCheck,
  Trophy,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/home";

const map = {
  handshake: Handshake,
  target: Target,
  users: Users,
  gift: Gift,
  eye: Eye,
  flag: Flag,
  gem: Gem,
  chart: ChartNoAxesColumnIncreasing,
  layers: Layers,
  megaphone: Megaphone,
  award: Award,
  briefcase: Briefcase,
  calendar: Calendar,
  mapPin: MapPin,
  clipboard: ClipboardList,
  lightbulb: Lightbulb,
  settings: Settings,
  search: Search,
  badgeCheck: BadgeCheck,
  trendingUp: TrendingUp,
  package: Package,
  mic: Mic,
  palette: Palette,
  compass: Compass,
  graduationCap: GraduationCap,
  shirt: Shirt,
  coffee: Coffee,
  shoppingBag: ShoppingBag,
  usb: Usb,
  fileText: FileText,
  sliders: SlidersHorizontal,
  truck: Truck,
  shieldCheck: ShieldCheck,
  trophy: Trophy,
} satisfies Record<IconName, unknown>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = map[name];
  return <Cmp aria-hidden {...props} />;
}

/* Brand icons (not in lucide). Simple single-path marks. */
type SvgProps = React.SVGProps<SVGSVGElement>;

export const FacebookIcon = (p: SvgProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14 2c-3.3 0-4 2.4-4 4v2.5H8V12h2v10h4V12h2.7l.4-3.5H14Z" />
  </svg>
);
export const LinkedinIcon = (p: SvgProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.12v5.84h-4v-5.18c0-1.24-.02-2.83-1.73-2.83-1.73 0-2 1.35-2 2.74v5.27h-4V9.75Z" />
  </svg>
);
export const XIcon = (p: SvgProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.22-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
  </svg>
);
export const YoutubeIcon = (p: SvgProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z" />
  </svg>
);
export const InstagramIcon = (p: SvgProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const WhatsappIcon = (p: SvgProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
  </svg>
);
