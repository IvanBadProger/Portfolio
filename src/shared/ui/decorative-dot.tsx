import type { ClassNameValue } from "tailwind-merge";
import { cn } from "../lib";

interface DecorativeDotProps {
  position: ClassNameValue;
  size: ClassNameValue;
  delay: ClassNameValue;
  color?: 'primary' | 'secondary' | 'accent';
  className?: string
}

export const DecorativeDot = ({ position, size, delay, color: colorClass = 'primary', className }: DecorativeDotProps) => {
  const color = {
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    accent: 'bg-accent'
  }[colorClass]
  return (
    <div className={cn(
      'absolute rounded-full animate-ping', size, position, color, delay, className
    )} />
  )
};