import { cn } from "@/shared/lib";

interface PrincipleCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export const PrincipleCard = ({ icon: Icon, title, description }: PrincipleCardProps) => (
  <div className={cn(
    "group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border",
    "hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
  )}>
    <div className={cn(
      "absolute inset-0 bg-linear-to-r from-primary/0 via-primary/5 to-primary/0",
      "opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
    )} />
    <div className="relative">
      <div className={cn(
        "inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4",
        "group-hover:bg-primary/20 transition-colors"
      )}>
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h4 className="text-lg font-bold mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  </div>
);