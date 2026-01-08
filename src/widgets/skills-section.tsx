import { Cpu, Code, Palette, Brain, Zap, Layers, Globe, GitBranch, Database, Sparkles, Rocket, Atom, Terminal } from 'lucide-react';
import { Container } from '@/shared/ui';
import { cn } from '@/shared/lib';
import { Section, SectionBadge, SectionTitle, SectionDescription } from '@/shared/ui/section';
import { StatCard } from './hero-section/stat-card';

// =============== КОНСТАНТЫ ===============
const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend Mastery',
    icon: Code,
    color: 'from-primary/20 to-primary/40',
    skills: [
      { name: 'React', level: 95, description: 'Hooks, Context, Concurrent Features' },
      { name: 'TypeScript', level: 90, description: 'Advanced Types, Generics' },
      { name: 'Next.js', level: 88, description: 'App Router, Server Components' },
      { name: 'Vue.js', level: 85, description: 'Composition API, Vuex' },
      { name: 'Svelte', level: 80, description: 'Reactive Stores, Transitions' },
      { name: 'Astro', level: 75, description: 'Islands Architecture' }
    ]
  },
  {
    id: 'design',
    name: 'UI/UX Design',
    icon: Palette,
    color: 'from-secondary/20 to-secondary/40',
    skills: [
      { name: 'Figma', level: 92, description: 'Design Systems, Auto Layout' },
      { name: 'Tailwind CSS', level: 95, description: 'Utility-First, JIT' },
      { name: 'Framer Motion', level: 88, description: 'Spring Animations' },
      { name: 'Three.js', level: 75, description: 'WebGL, 3D Rendering' },
      { name: 'GSAP', level: 82, description: 'Timeline Animations' },
      { name: 'Accessibility', level: 90, description: 'WCAG 2.1, ARIA' }
    ]
  },
  {
    id: 'systems',
    name: 'Systems Thinking',
    icon: Cpu,
    color: 'from-accent/20 to-accent/40',
    skills: [
      { name: 'Architecture', level: 88, description: 'Microservices, Clean Architecture' },
      { name: 'Performance', level: 92, description: 'Core Web Vitals, Optimization' },
      { name: 'Testing', level: 85, description: 'Jest, Cypress, Testing Library' },
      { name: 'DevOps', level: 78, description: 'Docker, CI/CD, Vercel' },
      { name: 'GraphQL', level: 83, description: 'Apollo, Schema Design' },
      { name: 'State Management', level: 90, description: 'Redux, Zustand, MobX' }
    ]
  }
] as const;

const TECH_STATS = [
  { icon: Code, value: '10+', label: 'Фреймворков' },
  { icon: Globe, value: '50k+', label: 'Строк кода' },
  { icon: Sparkles, value: '150+', label: 'Компонентов' },
  { icon: Rocket, value: '99.9%', label: 'Доступность' }
] as const;

// =============== КОМПОНЕНТЫ ===============
interface SkillBarProps {
  name: string;
  level: number;
  description: string;
  color: string;
}

const SkillBar = ({ name, level, description, color }: SkillBarProps) => (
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

interface SkillCategoryProps {
  category: typeof SKILL_CATEGORIES[number];
}

const SkillCategory = ({ category }: SkillCategoryProps) => {
  const Icon = category.icon;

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

// =============== ОСНОВНОЙ КОМПОНЕНТ ===============
export function SkillsSection() {
  return (
    <Section id="skills" className="relative py-20 md:py-32 overflow-hidden">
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
            Экспертиза
          </SectionBadge>

          <SectionTitle>
            [Технологический] стек
          </SectionTitle>

          <SectionDescription className="mb-12">
            Глубокое понимание современных веб-технологий и их взаимосвязей.
            От базовых принципов до архитектурных паттернов.
          </SectionDescription>

          {/* Статистика */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {TECH_STATS.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </div>

        {/* Категории навыков */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {SKILL_CATEGORIES.map((category) => (
            <SkillCategory key={category.id} category={category} />
          ))}
        </div>

        {/* Дополнительная информация */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-sm border">
            <div className="flex items-center gap-3 mb-4">
              <Atom className="h-6 w-6 text-primary" />
              <h4 className="text-lg font-bold">Подход к разработке</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>Atomic Design + Component-Driven Development</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                <span>Performance-first mindset</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>TypeScript как стандарт</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-card/30 backdrop-blur-sm border">
            <div className="flex items-center gap-3 mb-4">
              <GitBranch className="h-6 w-6 text-primary" />
              <h4 className="text-lg font-bold">Принципы работы</h4>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>SOLID и Clean Architecture</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                <span>Mobile-first responsive design</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>Continuous learning & adaptation</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Заключение */}
        <div className="text-center">
          <div className="inline-flex flex-col items-center gap-4 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Terminal className="h-4 w-4" />
              <span>Постоянно изучаю новые технологии и подходы</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Каждый проект — это возможность применить и улучшить навыки,
              создавая продукты, которые сочетают техническое совершенство с безупречным UX.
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