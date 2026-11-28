import {
  BrainCircuit,
  BarChart3,
  Code2,
  PieChart,
  ShieldCheck,
  Cloud,
  Terminal,
  type LucideProps,
} from 'lucide-react';

// Maps the string icon names stored in career data to actual lucide components.
// Add new mappings here when new careers are added.
const iconMap = {
  BrainCircuit,
  BarChart3,
  Code2,
  PieChart,
  ShieldCheck,
  Cloud,
  Terminal,
} as const;

type IconName = keyof typeof iconMap;

interface CareerIconProps extends LucideProps {
  name: string;
}

export default function CareerIcon({ name, ...props }: CareerIconProps) {
  const Icon = (iconMap as Record<string, (p: LucideProps) => JSX.Element>)[name] ?? Code2;
  return <Icon {...props} />;
}

export type { IconName };
