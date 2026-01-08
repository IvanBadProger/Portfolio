import { Code, Palette, Zap, Layers, Globe, Sparkles, Brain, Cpu, Users } from 'lucide-react';
import { Badge, Button, Container, Section, SectionBadge, SectionDescription, SectionTitle } from '@/shared/ui';
import { cn } from '@/shared/lib';
import { AchievementCard } from './AchievementCard';
import { PrincipleCard } from './PrincipleCard';
import { SkillCategory } from './SkillCategory';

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

// 🎯 Основной компонент
export function AboutSection() {
  return (
    <Section id="about" className="relative overflow-hidden">

      <Container className="relative z-10">
        <div className="text-center mb-16 flex flex-col gap-2 items-center">
          <SectionBadge>
            Опыт & Экспертиза
          </SectionBadge>

          <SectionTitle>
            [Не просто код],
            а цифровые произведения
          </SectionTitle>

          <SectionDescription>
            5+ лет создаю интерактивные интерфейсы, которые сочетают безупречный дизайн
            с техническим совершенством. От концепции до релиза.
          </SectionDescription>
        </div>

        {/* Достижения */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {ACHIEVEMENTS.map((achievement) => (
            <AchievementCard key={achievement.label} {...achievement} />
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Принципы работы */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6">Мой подход</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {PRINCIPLES.map((principle) => (
                <PrincipleCard key={principle.title} {...principle} />
              ))}
            </div>
          </div>

          {/* Стек технологий */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Основной стек</h3>
            <div className="space-y-6">
              {SKILLS.map((skill) => (
                <SkillCategory key={skill.category} {...skill} />
              ))}
            </div>
          </div>
        </div>

        {/* Призыв к действию */}
        <div className="text-center">
          <Button
            size="lg"
            className={cn(
              "px-8 py-6 text-lg",
            )}
            asChild
          >
            <a href="#projects">Смотреть проекты</a>
          </Button>

          <p className="text-sm text-muted-foreground mt-4">
            От SPA-приложений до сложных веб-платформ
          </p>
        </div>
      </Container>

    </Section>
  );
}