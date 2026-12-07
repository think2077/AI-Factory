import {
  Bot, Box, Code2, FileText, Github, Headphones, Image, Layers, MessageCircle, Palette,
  PenLine, Puzzle, Search, ShoppingBag, Sparkles, Video, Briefcase, type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Bot, Box, Code2, FileText, Github, Headphones, Image, Layers, MessageCircle, Palette,
  PenLine, Puzzle, Search, ShoppingBag, Sparkles, Video,
  Briefcase,
};

export function CategoryIcon({ name, size = 22 }: { name: string; size?: number }) {
  const Icon = iconMap[name] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.8} />;
}
