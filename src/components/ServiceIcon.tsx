import {
  AlertTriangle,
  Bath,
  BatteryCharging,
  Building2,
  Cable,
  Container,
  Droplet,
  Droplets,
  Fan,
  Flame,
  Gauge,
  Hammer,
  LayoutGrid,
  Pipette,
  SearchCheck,
  ShieldAlert,
  ShieldCheck,
  ShowerHead,
  Sparkles,
  ToggleRight,
  Wrench,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  Zap,
  Cable,
  Wrench,
  ShieldAlert,
  LayoutGrid,
  Fan,
  Sparkles,
  ToggleRight,
  AlertTriangle,
  BatteryCharging,
  ShieldCheck,
  Pipette,
  Droplets,
  Bath,
  ShowerHead,
  Droplet,
  Gauge,
  Container,
  Hammer,
  Building2,
  Flame,
  SearchCheck,
} as const;

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
