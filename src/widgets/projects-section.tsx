import { cn } from '@/shared/lib';
import { Badge, Button, Container, Section, SectionBadge, SectionDescription, SectionTitle } from '@/shared/ui';
import { Code, ExternalLink, Eye, Github, Star } from 'lucide-react';

// =============== КОНСТАНТЫ ===============
const PROJECTS = [
  {
    id: 1,
    title: 'Neo Dashboard',
    description: 'Интеллектуальная аналитика с ML предсказаниями и 3D визуализациями',
    tags: ['React 18', 'TypeScript', 'Three.js', 'WebGL', 'D3.js', 'OpenAI'],
    linear: 'from-primary/20 via-primary/30 to-primary/40',
    github: '#',
    demo: '#',
    featured: true,
    highlights: ['Real-time 3D', 'ML inference', 'WebGL'],
    layout: 'wide',
    demoType: 'dashboard'
  },
  {
    id: 2,
    title: 'Quantum Design System',
    description: 'Атомарная дизайн-система с генерацией кода и темной материей',
    tags: ['Vue 3', 'TypeScript', 'Vite', 'Storybook', 'Figma Plugin'],
    linear: 'from-secondary/20 via-secondary/30 to-secondary/40',
    github: '#',
    demo: '#',
    featured: true,
    highlights: ['Design tokens', 'Codegen', 'A11y AAA'],
    layout: 'tall',
    demoType: 'design'
  },
  {
    id: 3,
    title: 'Nebula Chat',
    description: 'P2P мессенджер с квантовым шифрованием и голограммными аватарами',
    tags: ['Next.js 14', 'WebRTC', 'WebSocket', 'Crypto', 'PWA'],
    linear: 'from-accent/20 via-accent/30 to-accent/40',
    github: '#',
    demo: '#',
    highlights: ['E2E Encryption', 'WebRTC', 'PWA Offline'],
    layout: 'normal',
    demoType: 'chat',
    featured: false,
  },
  {
    id: 4,
    title: 'Cosmos Portfolio',
    description: 'Интерактивное портфолио с гравитационными анимациями и AI-гидом',
    tags: ['Astro', 'React', 'GSAP', 'TensorFlow.js', 'Web Audio'],
    linear: 'from-primary/15 via-primary/25 to-primary/35',
    github: '#',
    demo: '#',
    highlights: ['GSAP', 'AI Assistant', 'Web Audio API'],
    layout: 'normal',
    demoType: 'portfolio',
    featured: false,
  }
] as const;

// =============== КОМПОНЕНТЫ ===============
interface ProjectCardProps {
  project: typeof PROJECTS[number];
}

const ProjectCard = ({ project }: ProjectCardProps) => {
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
      layoutClasses[project.layout]
    )}>
      {/* Фон */}
      <div className={cn(
        "absolute inset-0 bg-linear-to-br opacity-40",
        project.linear,
        "group-hover:opacity-60 transition-opacity duration-500"
      )} />

      {/* Контент */}
      <div className="relative flex-1 p-6 flex flex-col">
        {/* Заголовок */}
        <header className="mb-4">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-2xl font-bold pr-8">{project.title}</h3>
            {project.featured && (
              <Badge variant="default" className="bg-primary/20 text-primary border-primary/30">
                <Star className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {project.description}
          </p>
        </header>

        {/* Хайлайты */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {project.highlights.map((highlight) => (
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

        {/* Технологии */}
        <div className="mt-auto">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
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
            <ProjectButton href={project.github} icon={Github}>
              Код
            </ProjectButton>
            <ProjectButton href={project.demo} icon={Eye} variant="default">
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

interface ProjectButtonProps {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  variant?: 'default' | 'outline';
}

const ProjectButton = ({ href, icon: Icon, children, variant = 'outline' }: ProjectButtonProps) => (
  <Button
    size="sm"
    variant={variant}
    className="flex-1 group/btn backdrop-blur-sm"
    asChild
  >
    <a href={href} target="_blank" rel="noopener noreferrer">
      <Icon className="h-4 w-4 mr-2 transition-transform duration-300 group-hover/btn:scale-110" />
      {children}
    </a>
  </Button>
);

// =============== ОСНОВНОЙ КОМПОНЕНТ ===============
export function ProjectsSection() {
  return (
    <Section id="projects" className="relative overflow-hidden">
      {/* Фон */}
      <div className="absolute inset-0 bg-linear-to-br from-background via-background/95 to-primary/5" />

      <Container className="relative z-10">
        {/* Заголовок */}
        <SectionHeader />

        {/* Основная сетка */}
        <div className="mb-16">
          <div className="flex gap-6 pb-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="min-w-[320px] md:min-w-100 shrink-0 snap-start"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <CTAButton />
          <p className="text-sm text-muted-foreground mt-4 max-w-md mx-auto">
            Каждый проект — это исследование возможностей современных веб-технологий
          </p>
        </div>
      </Container>
    </Section>
  );
}

// =============== ВСПОМОГАТЕЛЬНЫЕ КОМПОНЕНТЫ ===============
const SectionHeader = () => (
  <div className="text-center mb-16 flex-col flex gap-y-4 items-center">
    <SectionBadge icon={Code}>Архитектура & Дизайн</SectionBadge>

    <SectionTitle >
      [Технологические] системы
    </SectionTitle>

    <SectionDescription>
      От концепции до продакшена. Каждый проект демонстрирует архитектурное мышление
      и внимание к деталям.
    </SectionDescription>
  </div>
);

const CTAButton = () => (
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
    <a href="https://github.com" target="_blank" rel="noopener noreferrer">
      <span className="relative z-10 flex items-center gap-3">
        <span>
          Исследовать код
        </span>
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
);
