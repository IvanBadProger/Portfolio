import { cn } from "@/shared/lib";

interface SkillCategoryProps {
  category: string;
  items: readonly string[];
}

export const SkillCategory = ({ category, items }: SkillCategoryProps) => (
  <div className={cn(
    "group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border",
    "hover:border-primary/50 transition-all duration-500 hover:-translate-y-2"
  )}>
    <div className={cn(
      "absolute inset-0 bg-linear-to-r from-primary/0 via-primary/5 to-primary/0",
      "opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
    )} />
    <h3 className={cn(
      "text-xl font-bold mb-4 bg-clip-text text-transparent",
      "bg-linear-to-r from-primary to-primary-foreground"
    )}>
      {category}
    </h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className={cn(
            "px-3 py-1.5 bg-primary/10 rounded-full text-sm font-medium",
            "hover:bg-primary/20 hover:scale-105 transition-all duration-300"
          )}
        >
          {item}
        </span>
      ))}
    </div>
  </div>
);