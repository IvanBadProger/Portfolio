import { cn } from "@/shared/lib";

interface AchievementCardProps {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}

export const AchievementCard = ({ icon: Icon, value, label }: AchievementCardProps) => (
  <div className={cn(
    "relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border group"
  )}>
    <div className={cn(
      "absolute inset-0 bg-linear-to-r from-primary/0 to-primary/5",
      "opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
    )} />
    <div className="relative">
      <Icon className={cn(
        "h-10 w-10 text-primary mb-3 mx-auto",
        "group-hover:scale-110 group-hover:rotate-12 transition-all duration-500"
      )} />
      <div className={cn(
        "text-4xl font-bold bg-clip-text text-transparent",
        "bg-linear-to-r from-primary to-primary-foreground"
      )}>
        {value}
      </div>
      <div className="text-sm text-muted-foreground mt-2">{label}</div>
    </div>
  </div>
);