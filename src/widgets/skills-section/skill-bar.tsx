import { cn } from "@/shared/lib";

interface SkillBarProps {
  name: string;
  level: number;
  description: string;
  color: string;
}

export const SkillBar = ({ name, level, description, color }: SkillBarProps) => (
  <div className="group relative p-4 rounded-xl bg-card/50 backdrop-blur-sm border hover:border-primary/50 transition-all duration-300">
    <div className={cn(
      "absolute inset-0 rounded-xl bg-linear-to-r opacity-0",
      color,
      "group-hover:opacity-10 transition-opacity duration-500"
    )} />

    <div className="relative">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-medium">{name}</span>
        </div>
        <span className="text-sm text-primary font-bold">{level}%</span>
      </div>

      <div className="h-2 bg-background/50 rounded-full overflow-hidden mb-2">
        <div
          className={cn("h-full rounded-full transition-all duration-1000", color)}
          style={{ width: `${level}%` }}
        />
      </div>

      <p className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {description}
      </p>
    </div>
  </div>
);