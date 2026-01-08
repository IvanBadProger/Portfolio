import type { ClassNameValue } from "tailwind-merge";
import { cn } from "../lib";

interface BounceIconProps {
  position: ClassNameValue;
  icon: React.ComponentType<{ className?: string }>;
  rotation: ClassNameValue;
  delay: ClassNameValue;
  className?: string
}

export const BounceIcon = ({ position, icon: Icon, rotation, delay, className }: BounceIconProps) => (
  // fix: лишняя обертка?
  <div className={cn('absolute animate-bounce', position, delay)}>
    <div className={cn("p-3 rounded-xl bg-card/50 backdrop-blur-sm border", rotation, className)}>
      <Icon className="h-8 w-8 text-primary" />
    </div>
  </div>
);
