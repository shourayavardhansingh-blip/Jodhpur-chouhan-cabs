import {
  Plane,
  Train,
  Compass,
  Map,
  Car,
  Sliders,
  Briefcase,
  Crown,
  Globe,
} from "lucide-react";
import type { ServiceItem } from "@/data/servicesData";

const iconMap = {
  Plane,
  Train,
  Compass,
  Map,
  Car,
  Sliders,
  Briefcase,
  Crown,
  Globe,
};

export function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const Icon = iconMap[name] || Car;
  return <Icon className={className} />;
}
