---
sectionId: "skills"
order: 40

badgeText: "Что я использую"
title: "Мой стек"
description: "Сфокусирован на экосистеме React и TypeScript. Глубоко знаю выбранные технологии, а не поверхностно десятки."

# Заменяем на реальные метрики
techStats:
  - iconName: "Code"
    value: "4+"
    label: "Года с React"  # Вместо "Фреймворков"
  - iconName: "Cpu"
    value: "100%"
    label: "TypeScript"  # Показывает принципиальность
  - iconName: "Rocket"
    value: "С нуля"
    label: "Архитектура"  # Вместо абстрактных "Компонентов"
  - iconName: "Globe"
    value: "Монорепо"
    label: "Turbopack"  # Ваш уникальный кейс

# Категории переименовываем и сужаем до вашего
skillCategories:
  - id: "core"
    name: "Frontend · Ядро"
    iconName: "Cpu"
    color: "from-blue-500/20 to-indigo-700/40"
    skills:
      - name: "React"
        level: 95
        description: "Хуки, контекст, оптимизация, кастомные хуки"
      - name: "TypeScript"
        level: 90
        description: "Дженерики, утилиты, strict mode"
      - name: "Next.js"
        level: 85
        description: "App Router, Server Actions, кэширование"
      - name: "Astro"
        level: 75
        description: "Islands, SSG, интеграция с React"

  - id: "state-ui"
    name: "Состояние & UI"
    iconName: "Brain"
    color: "from-emerald-500/20 to-teal-700/40"
    skills:
      - name: "Zustand / RTK"
        level: 85
        description: "Глобальное состояние, middleware"
      - name: "React Query / SWR"
        level: 80
        description: "Серверное состояние, кэширование, инвалидация"
      - name: "Tailwind CSS"
        level: 90
        description: "Утилитарный подход, кастомизация"
      - name: "Shadcn/ui"
        level: 80
        description: "Компоненты, accessibility"
      - name: "React Hook Form"
        level: 85
        description: "Валидация (Zod), производительность"

  - id: "backend-tools"
    name: "Backend & Инструменты"
    iconName: "Cpu"
    color: "from-purple-500/20 to-fuchsia-700/40"
    skills:
      - name: "Node.js"
        level: 75
        description: "REST API, работа с БД, Telegram боты"
      - name: "Prisma"
        level: 70
        description: "ORM, миграции, типизация"
      - name: "Turbopack / Vite"
        level: 75
        description: "Сборка, монорепозитории, dev server"
      - name: "Git"
        level: 85
        description: "Ветки, PR, семантические коммиты"
      - name: "Figma"
        level: 80
        description: "Вёрстка по макетам, дизайн-системы"

# Заменяем общие фразы на ваш подход
approachTitle: "Как я работаю"
approachItems:
  - "Сначала проектирую архитектуру и состояние, потом пишу код"
  - "TypeScript по умолчанию — типы как документация"
  - "Декомпозирую сложные задачи на компоненты и модули"

principlesTitle: "Что для меня важно"
principlesItems:
  - "Чистый и поддерживаемый код > умный код"
  - "Производительность с самого начала"
  - "Документация в коде и README"

conclusion: "Выбираю технологии под задачу, а не под тренд. Глубоко погружаюсь в то, что использую."
tagline: "Учусь в процессе, разбираюсь в деталях"
---