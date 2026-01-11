import { cn } from '@/shared/lib';
import { Button, Container, Section, SectionBadge, SectionDescription, SectionTitle } from '@/shared/ui';
import { Brain, Code, Cpu, Globe, Layers, Palette, Users, Zap } from 'lucide-react';
import { AchievementCard } from './AchievementCard';
import { PrincipleCard } from './PrincipleCard';
import { SkillCategory } from './SkillCategory';
import type { CollectionEntry } from 'astro:content';

const SKILLS = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Vue', 'Svelte'] },
  { category: 'UI/UX', items: ['Figma', 'Tailwind', 'Framer Motion', 'Shadcn/ui'] },
  { category: 'Tools', items: ['Vite', 'Webpack', 'Git', 'Jest', 'Cypress'] }
] as const;

const ACHIEVEMENTS = [
  { icon: Layers, value: '150+', label: 'Проектов' },
  { icon: Zap, value: '99%', label: 'Satisfaction' },
  { icon: Users, value: '50+', label: 'Клиентов' },
  { icon: Globe, value: '∞', label: 'Кофе' }
] as const;

const PRINCIPLES = [
  {
    icon: Code,
    title: 'Чистый код',
    description: 'Семантическая верстка, строгая типизация, SOLID-принципы'
  },
  {
    icon: Palette,
    title: 'Pixel Perfect',
    description: 'Точное соответствие дизайну, анимации в 60fps'
  },
  {
    icon: Brain,
    title: 'UX-driven',
    description: 'Фокус на пользователе, доступность, интуитивность'
  },
  {
    icon: Cpu,
    title: 'Перформанс',
    description: 'Core Web Vitals, оптимизация загрузки, кэширование'
  }
] as const;

const iconMap = {
  'Layers': Layers,
  'Zap': Zap,
  'Users': Users,
  'Globe': Globe,
  'Code': Code,
  'Palette': Palette,
  'Brain': Brain,
  'Cpu': Cpu,
} as const;

type AboutSectionProps = CollectionEntry<'about'>['data']

// 🎯 Основной компонент
export function AboutSection({
  sectionId = "about",
  badgeText = "Опыт & Экспертиза",
  title = "[Не просто код], а цифровые произведения",
  description = "5+ лет создаю интерактивные интерфейсы, которые сочетают безупречный дизайн с техническим совершенством. От концепции до релиза.",
  achievements = [],
  principles = [],
  skills = [],
  ctaButtonText = "Смотреть проекты",
  ctaButtonLink = "#projects",
  ctaSubtext = "От SPA-приложений до сложных веб-платформ"
}: AboutSectionProps) {


  const transformedAchievements = achievements.map(item => ({
    ...item,
    icon: iconMap[item.iconName as keyof typeof iconMap]
  }));

  const transformedPrinciples = principles.map(item => ({
    ...item,
    icon: iconMap[item.iconName as keyof typeof iconMap]
  }));


  return (
    <Section id={sectionId} className="relative overflow-hidden">
      <Container className="relative z-10">
        <div className="text-center mb-16 flex flex-col gap-2 items-center">
          <SectionBadge>
            {badgeText}
          </SectionBadge>

          <SectionTitle>
            {title}
          </SectionTitle>

          <SectionDescription>
            {description}
          </SectionDescription>
        </div>

        {/* Достижения из данных коллекции */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {transformedAchievements.map((achievement) => (
            <AchievementCard
              key={achievement.label}
              icon={achievement.icon}
              value={achievement.value}
              label={achievement.label}
            />
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Принципы работы из данных коллекции */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6">Мой подход</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {transformedPrinciples.map((principle) => (
                <PrincipleCard
                  key={principle.title}
                  icon={principle.icon}
                  title={principle.title}
                  description={principle.description}
                />
              ))}
            </div>
          </div>

          {/* Стек технологий из данных коллекции */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Основной стек</h3>
            <div className="space-y-6">
              {skills.map((skill) => (
                <SkillCategory
                  key={skill.category}
                  category={skill.category}
                  items={skill.items}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Призыв к действию из данных коллекции */}
        <div className="text-center">
          <Button
            size="lg"
            className={cn("px-8 py-6 text-lg")}
            asChild
          >
            <a href={ctaButtonLink}>
              {ctaButtonText}
            </a>
          </Button>

          {ctaSubtext && (
            <p className="text-sm text-muted-foreground mt-4">
              {ctaSubtext}
            </p>
          )}
        </div>
      </Container>
    </Section>
  );
}