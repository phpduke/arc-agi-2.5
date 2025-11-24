import { LucideIcon } from "lucide-react";

export interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ArcGridProps {
  grid: number[][];
  label?: string;
}

export interface StatData {
  name: string;
  score: number;
  fill?: string;
}