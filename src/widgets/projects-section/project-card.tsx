import { cn } from "@/shared/lib";
import { Badge } from "@/shared/ui";
import { Eye, Github, Star } from "lucide-react";
import { ProjectButton } from "./project-button";
import { z } from "astro:schema";


const ProjectSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  linear: z.string(), // Градиент для карточки
  github: z.string().url().optional(), // Ссылка на GitHub
  demo: z.string().url().optional(),   // Ссылка на демо
  featured: z.boolean().default(false),
  highlights: z.array(z.string()).optional(),
  layout: z.enum(['wide', 'tall', 'normal']).default('normal'),
})
type ProjectCardProps = z.infer<typeof ProjectSchema>

export const ProjectCard = ({ demo, description, featured, github, highlights, id, layout, linear, tags, title, }: ProjectCardProps) => {
  const layoutClasses = {
    normal: 'col-span-1 row-span-1',
    wide: 'md:col-span-2',
    tall: 'md:row-span-2'
  };

  return (
    <article className={cn(
      "group relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-sm border",
      "hover:border-primary/50 transition-all duration-500",
      "min-h-80 flex flex-col",
      layoutClasses[layout]
    )}>
      {/* Фон */}
      <div className={cn(
        "absolute inset-0 bg-linear-to-br opacity-40",
        linear,
        "group-hover:opacity-60 transition-opacity duration-500"
      )} />

      {/* Контент */}
      <div className="relative flex-1 p-6 flex flex-col">
        {/* Заголовок */}
        <header className="mb-4">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-2xl font-bold pr-8">{title}</h3>
            {featured && (
              <Badge variant="default" className="bg-primary/20 text-primary border-primary/30">
                <Star className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </header>

        {highlights &&
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {highlights.map((highlight) => (
                <Badge
                  key={highlight}
                  variant="outline"
                  className="bg-background/50 border-border/50"
                >
                  {highlight}
                </Badge>
              ))}
            </div>
          </div>
        }


        {/* Технологии */}
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-background/40 backdrop-blur-sm rounded-full text-xs border border-border/30"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Кнопки */}
          <div className="flex gap-3">
            <ProjectButton href={github || '#'} icon={Github}>
              Код
            </ProjectButton>
            <ProjectButton href={demo || '#'} icon={Eye} variant="default">
              Демо
            </ProjectButton>
          </div>
        </div>
      </div>

      {/* Hover эффект */}
      <div className={cn(
        "absolute inset-0 bg-linear-to-t from-background/30 via-transparent to-transparent",
        "opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
      )} />
    </article>
  );
};