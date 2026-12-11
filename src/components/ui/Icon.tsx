import { ArrowLeftRight, BarChart3, Eye, Flag, Globe, Handshake, Layers, Leaf, MessageSquare, PieChart, Search, Shield, SlidersHorizontal, Target, TrendingUp, Users } from "lucide-react";
import type { IconKey } from "@/content/types";

const icons = {
  layers: Layers,
  bars: BarChart3,
  shield: Shield,
  globe: Globe,
  target: Target,
  handshake: Handshake,
  sliders: SlidersHorizontal,
  arrows: ArrowLeftRight,
  trend: TrendingUp,
  pie: PieChart,
  users: Users,
  eye: Eye,
  flag: Flag,
  chat: MessageSquare,
  search: Search,
  leaf: Leaf,
};

export function Icon({ name, className }: { name: IconKey; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" strokeWidth={1.25} className={className ?? "size-8"} />;
}
