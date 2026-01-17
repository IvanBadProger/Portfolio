import { cn } from '@/shared/lib';
import { Button, Container, Section, SectionBadge, SectionDescription, SectionTitle } from '@/shared/ui';
import { Code, ExternalLink } from 'lucide-react';
import { ProjectCard } from './project-card';
import type { CollectionEntry } from 'astro:content';

// Тип для пропсов (только data из коллекции)
type ProjectsSectionProps = CollectionEntry<'projects'>['data']

// Основной компонент
export function ProjectsSection({
  sectionId = "projects",
  badgeText = "Архитектура & Дизайн",
  title = "[Технологические] системы",
  description = "От концепции до продакшена. Каждый проект демонстрирует архитектурное мышление и внимание к деталям.",
  projects = [],
  ctaButtonText = "Исследовать код",
  ctaButtonLink = "https://github.com",
  ctaSubtext = "Каждый проект — это исследование возможностей современных веб-технологий"
}: ProjectsSectionProps) {
  return (
    <Section id={sectionId} className="relative overflow-hidden">
      {/* Фон */}
      <div className="absolute inset-0 bg-linear-to-br from-background via-background/95 to-primary/5" />

      <Container className="relative z-10">
        {/* Заголовок */}
        <div className="text-center mb-16 flex-col flex gap-y-4 items-center">
          <SectionBadge icon={Code}>{badgeText}</SectionBadge>

          <SectionTitle>{title}</SectionTitle>

          <SectionDescription>{description}</SectionDescription>
        </div>

        {/* Основная сетка */}
        <div className="mb-16">
          <div className="flex gap-6 pb-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {projects.map((project) => (
              <div
                key={project.id}
                className="min-w-[320px] md:min-w-100 shrink-0 snap-start"
              >
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className={cn(
              "group relative overflow-hidden px-12 py-8 text-xl rounded-2xl",
              "bg-linear-to-r from-primary/10 via-primary/5 to-primary/10",
              "border-2 border-primary/20 hover:border-primary/40",
              "transition-all duration-500"
            )}
            asChild
          >
            <a href={ctaButtonLink} target="_blank" rel="noopener noreferrer">
              <span className="relative z-10 flex items-center gap-3">
                <span>{ctaButtonText}</span>
                <ExternalLink className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
              </span>

              <div className={cn(
                "absolute inset-0 bg-linear-to-r",
                "from-primary/0 via-primary/10 to-primary/0",
                "opacity-0 group-hover:opacity-100",
                "transition-opacity duration-500"
              )} />
            </a>
          </Button>

          {ctaSubtext && (
            <p className="text-sm text-muted-foreground mt-4 max-w-md mx-auto">
              {ctaSubtext}
            </p>
          )}
        </div>
      </Container>
    </Section>
  );
}