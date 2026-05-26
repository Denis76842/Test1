import {
  Sprout,
  Droplets,
  FlaskConical,
  Drill,
  Waves,
  Gem,
  Atom,
  Wheat,
  TestTubes,
  Flame,
  Palette,
  FlaskRound,
  Beaker,
  Cog,
  HardHat,
  Disc3,
  Wrench,
  Zap,
  Handshake,
  ShieldCheck,
  Truck,
  FileCheck2,
  MapPin,
  UserCheck,
  Search,
  FileSignature,
  Ship,
  Landmark,
  Package,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Sprout,
  Droplets,
  FlaskConical,
  Drill,
  Waves,
  Gem,
  Atom,
  Wheat,
  TestTubes,
  Flame,
  Palette,
  FlaskRound,
  Beaker,
  Cog,
  HardHat,
  Disc3,
  Wrench,
  Zap,
  Handshake,
  ShieldCheck,
  Truck,
  FileCheck2,
  MapPin,
  UserCheck,
  Search,
  FileSignature,
  Ship,
  Landmark,
};

export default function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = map[name] ?? Package;
  return <Cmp className={className} />;
}
