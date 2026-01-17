import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

// ========================
// 1. КОЛЛЕКЦИЯ ДЛЯ HERO
// ========================
const heroSection = defineCollection({
  loader: glob({
    base: './src/content/sections',
    pattern: 'hero.md', // ТОЧНО указываем файл
  }),
  schema: z.object({
    sectionId: z.literal('hero'), // ФИКСИРОВАННОЕ значение
    order: z.number().default(10),
    title: z.string(),
    typingTexts: z.array(z.string()).optional(),
    techStack: z.array(z.string()).optional(),
    badgeText: z.string().optional(),
    stats: z.array(
      z.object({
        iconName: z.enum(['Code', 'Cpu', 'Zap', 'Sparkles']),
        value: z.string(),
        label: z.string(),
      })
    ).optional(),
    primaryButtonText: z.string().optional(),
    primaryButtonLink: z.string().optional(),
    secondaryButtonText: z.string().optional(),
    secondaryButtonLink: z.string().optional(),
  })
});

// ========================
// 2. КОЛЛЕКЦИЯ ДЛЯ ABOUT
// ========================
const aboutSection = defineCollection({
  loader: glob({
    base: './src/content/sections',
    pattern: 'about.md', // ТОЧНО указываем файл
  }),
  schema: z.object({
    // Базовые поля
    sectionId: z.literal('about'), // ФИКСИРОВАННОЕ значение
    order: z.number().default(20),

    // Заголовочный блок
    badgeText: z.string(),
    title: z.string(),
    description: z.string(),

    // Массив достижений
    achievements: z.array(
      z.object({
        iconName: z.enum(['Layers', 'Zap', 'Users', 'Globe']), // Только иконки для achievements
        value: z.string(),
        label: z.string(),
      })
    ),

    // Массив принципов
    principles: z.array(
      z.object({
        iconName: z.enum(['Code', 'Palette', 'Brain', 'Cpu']), // Только иконки для principles
        title: z.string(),
        description: z.string(),
      })
    ),

    // Массив навыков
    skills: z.array(
      z.object({
        category: z.string(),
        items: z.array(z.string()),
      })
    ),

    // Кнопка и подпись
    ctaButtonText: z.string(),
    ctaButtonLink: z.string(),
    ctaSubtext: z.string(),
  })
});

// ========================
// 3. КОЛЛЕКЦИЯ ДЛЯ PROJECTS
// ========================
const projectsSection = defineCollection({
  loader: glob({
    base: './src/content/sections',
    pattern: 'projects.md', // Отдельный файл для проектов
  }),
  schema: z.object({
    // Базовые поля
    sectionId: z.literal('projects'),
    order: z.number().default(30), // После about (20)

    // Заголовочный блок
    badgeText: z.string(),
    title: z.string(),
    description: z.string(),

    // Массив проектов
    projects: z.array(
      z.object({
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
    ),

    // CTA секция
    ctaButtonText: z.string(),
    ctaButtonLink: z.string().url(),
    ctaSubtext: z.string(),
  })
});

// ========================
// 4. КОЛЛЕКЦИЯ ДЛЯ SKILLS
// ========================
const skillsCollection = defineCollection({
  loader: glob({
    base: './src/content/sections',
    pattern: 'skills.md',
  }),
  schema: z.object({
    sectionId: z.literal('skills'),
    order: z.number().default(40), // После projects (30)

    // Заголовочный блок
    badgeText: z.string(),
    title: z.string(),
    description: z.string(),

    // Массив статистики
    techStats: z.array(
      z.object({
        iconName: z.enum(['Code', 'Globe', 'Sparkles', 'Rocket', 'Cpu', 'Database']),
        value: z.string(),
        label: z.string(),
      })
    ),

    // Категории навыков
    skillCategories: z.array(
      z.object({
        id: z.string(),
        name: z.string(),
        iconName: z.enum(['Code', 'Palette', 'Cpu', 'Brain', 'GitBranch', 'Database']),
        color: z.string(),
        skills: z.array(
          z.object({
            name: z.string(),
            level: z.number().min(0).max(100),
            description: z.string(),
          })
        ),
      })
    ),

    // Дополнительные блоки
    approachTitle: z.string(),
    approachItems: z.array(z.string()),
    principlesTitle: z.string(),
    principlesItems: z.array(z.string()),

    // Заключение
    conclusion: z.string(),
    tagline: z.string(),
  })
});

// Обновите экспорт
export const collections = {
  'hero': heroSection,
  'about': aboutSection,
  'projects': projectsSection,
  'skills': skillsCollection,
};
