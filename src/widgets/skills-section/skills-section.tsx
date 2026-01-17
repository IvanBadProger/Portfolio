import { Container } from '@/shared/ui';
import { Section, SectionBadge, SectionDescription, SectionTitle } from '@/shared/ui/section';
import type { CollectionEntry } from 'astro:content';
import { Atom, Brain, GitBranch, Terminal } from 'lucide-react';
import { StatCard } from '../hero-section/stat-card';
import { SkillCategory } from './skill-category';
import { iconMap } from './constants';

type SkillsSectionProps = CollectionEntry<'skills'>['data']

// =============== ОСНОВНОЙ КОМПОНЕНТ ===============
export function SkillsSection({
  sectionId = "skills",
  badgeText = "Экспертиза",
  title = "[Технологический] стек",
  description = "Глубокое понимание современных веб-технологий и их взаимосвязей. От базовых принципов до архитектурных паттернов.",
  techStats = [],
  skillCategories = [],
  approachTitle = "Подход к разработке",
  approachItems = [],
  principlesTitle = "Принципы работы",
  principlesItems = [],
  conclusion = "Каждый проект — это возможность применить и улучшить навыки, создавая продукты, которые сочетают техническое совершенство с безупречным UX.",
  tagline = "Постоянно изучаю новые технологии и подходы"
}: SkillsSectionProps) {

  // Преобразуем techStats для StatCard
  const transformedStats = techStats.map(stat => ({
    ...stat,
    icon: iconMap[stat.iconName as keyof typeof iconMap]
  }));

  return (
    <Section id={sectionId} className="relative py-20 md:py-32 overflow-hidden">
      {/* Фоновые элементы */}
      <div className="absolute inset-0 bg-linear-to-b from-background via-background/95 to-primary/5" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <Container className="relative z-10">
        {/* Заголовок секции */}
        <div className="text-center mb-16">
          <SectionBadge icon={Brain} className="mb-6">
            {badgeText}
          </SectionBadge>

          <SectionTitle>
            {title}
          </SectionTitle>

          <SectionDescription className="mb-12">
            {description}
          </SectionDescription>

          {/* Статистика */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {transformedStats.map((stat) => (
              <StatCard
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </div>

        {/* Категории навыков */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </div>

        {/* Дополнительная информация */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-sm border">
            <div className="flex items-center gap-3 mb-4">
              <Atom className="h-6 w-6 text-primary" />
              <h4 className="text-lg font-bold">{approachTitle}</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {approachItems.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-sm border">
            <div className="flex items-center gap-3 mb-4">
              <GitBranch className="h-6 w-6 text-primary" />
              <h4 className="text-lg font-bold">{principlesTitle}</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {principlesItems.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Заключение */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center gap-4 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Terminal className="h-4 w-4" />
              <span>{tagline}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {conclusion}
            </p>
          </div>
        </div>
      </Container>

      {/* Декоративные элементы */}
      <div className="absolute top-1/4 left-10 w-2 h-2 bg-primary rounded-full animate-ping" />
      <div className="absolute bottom-1/3 right-10 w-3 h-3 bg-secondary rounded-full animate-ping delay-300" />
    </Section>
  );
}