import { cn } from "@/shared/lib";
import { iconMap } from "./constants";
import { SkillBar } from "./skill-bar";

interface SkillCategoryProps {
  category: {
    id: string;
    name: string;
    iconName: keyof typeof iconMap;
    color: string;
    skills: Array<{
      name: string;
      level: number;
      description: string;
    }>;
  };
}

export const SkillCategory = ({ category }: SkillCategoryProps) => {
  const Icon = iconMap[category.iconName];

  return (
    <div className="relative p-6 rounded-2xl bg-card/30 backdrop-blur-sm border group">
      <div className={cn(
        "absolute inset-0 rounded-2xl bg-linear-to-br opacity-10",
        category.color,
        "group-hover:opacity-20 transition-opacity duration-500"
      )} />

      <div className="relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-primary/10">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold">{category.name}</h3>
        </div>

        <div className="space-y-3">
          {category.skills.map((skill) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              description={skill.description}
              color={category.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
};