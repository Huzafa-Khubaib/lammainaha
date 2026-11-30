import {
  Inbox,
  Bot,
  Megaphone,
  Languages,
  Zap,
  Users,
  BarChart3,
  Puzzle,
  Layers,
  Shield,
  Headphones,
  Stethoscope,
  GraduationCap,
  Building2,
  Target,
  Home,
  ShoppingBag,
  Scissors,
  Car,
  Layout,
  Contact,
  Calendar,
  Workflow,
  Send,
  Sparkles,
  PieChart,
  Filter,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  inbox: Inbox,
  bot: Bot,
  megaphone: Megaphone,
  languages: Languages,
  zap: Zap,
  users: Users,
  "bar-chart": BarChart3,
  puzzle: Puzzle,
  layers: Layers,
  shield: Shield,
  headset: Headphones,
  stethoscope: Stethoscope,
  "graduation-cap": GraduationCap,
  building: Building2,
  target: Target,
  home: Home,
  "shopping-bag": ShoppingBag,
  scissors: Scissors,
  car: Car,
  layout: Layout,
  contact: Contact,
  calendar: Calendar,
  workflow: Workflow,
  send: Send,
  sparkles: Sparkles,
  "pie-chart": PieChart,
  filter: Filter,
};

export function IconByName({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = map[name] ?? Sparkles;
  return <Icon className={className} aria-hidden />;
}
