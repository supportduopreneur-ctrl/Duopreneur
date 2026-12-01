import {
  Cloud,
  Cpu,
  Database,
  Globe,
  Layers,
  PenTool,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

const iconMap = {
  globe: Globe,
  layers: Layers,
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  cpu: Cpu,
  "pen-tool": PenTool,
  server: Server,
  sparkles: Sparkles,
  cloud: Cloud,
  database: Database,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
} as const;

export function ServiceIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: ServiceIconKey;
  className?: string;
}) {
  const IconComponent = iconMap[icon] ?? Globe;
  return <IconComponent className={className} aria-hidden="true" />;
}
