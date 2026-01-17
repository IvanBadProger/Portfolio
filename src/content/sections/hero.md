---
# Эта часть между тремя черточками — FRONTMATTER.
# Здесь хранятся структурированные данные по схеме из config.ts
title: "Заголовок главной секции"
sectionId: "hero" # Должен совпадать с id в компоненте
order: 10 # Чем меньше число, тем раньше выводится

# Тексты для анимации печати
typingTexts: ["Превращаю идеи в код", "Frontend как искусство"]

# Список технологий для ротации
techStack: ["React", "TypeScript", "Astro", "Node.js", "Next.js"]

# Текст бейджа
badgeText: "Доступен для новых проектов"

# Массив статистики (карточки)
stats:
  - iconName: "Code"
    value: "50+"
    label: "Завершенных проектов"
  - iconName: "Cpu"
    value: "Более 3"
    label: "Лет в разработке"
  - iconName: "Zap"
    value: "100%"
    label: "Качества"
  - iconName: "Sparkles"
    value: "∞"
    label: "Идей"

# Тексты и ссылки кнопок
primaryButtonText: "Связаться со мной"
primaryButtonLink: "/contact"
secondaryButtonText: "Посмотреть работы"
secondaryButtonLink: "/portfolio"
---

<!-- Это тело Markdown-файла.
     Здесь можно добавить дополнительный текстовый контент,
     который будет отрендерен через entry.render(). -->

<!-- Для этой секции тело может быть пустым, так как весь контент в frontmatter. -->