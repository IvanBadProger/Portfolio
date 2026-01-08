import { Badge, Button, Container, Logo } from '@/shared/ui';
import { Mail, MessageSquare, Phone } from 'lucide-react';
import { Navigation } from './navigation';

const CONTACT_METHODS = [
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:hello@example.com',
    text: 'hello@example.com'
  },
  {
    icon: MessageSquare,
    label: 'Telegram',
    href: 'https://t.me/username',
    text: '@username'
  },
  {
    icon: Phone,
    label: 'VK',
    href: 'https://vk.com/username',
    text: 'vk.com/username'
  },
];

const QUICK_LINKS = [
  { href: '#about', label: 'Обо мне' },
  { href: '#projects', label: 'Проекты' },
  { href: '#skills', label: 'Навыки' },
  { href: '#contact', label: 'Контакты' },
];

const TECHNOLOGIES = ['React', 'TypeScript', 'Astro', 'Tailwind CSS', 'Node.js'];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card">
      <Container className="px-4 py-8 md:py-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4" >

        {/* Лого и описание */}
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Фронтенд-разработчик, создающий современные интерфейсы
            с React, TypeScript и Astro. Специализируюсь на производительных
            и доступных веб-приложениях.
          </p>
        </div>

        <Navigation orientation='vertical' items={QUICK_LINKS} />

        {/* Технологии */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Технологии</h3>
          <ul className="flex flex-wrap gap-2">
            {TECHNOLOGIES.map((tech) => (
              <li key={tech}>
                <Badge variant={'outline'}>
                  {tech}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        {/* Контакты */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Контакты</h3>
          <ul className="space-y-3">
            {CONTACT_METHODS.map((method) => {
              const Icon = method.icon;
              return (
                <li
                  key={method.label}
                >
                  <a
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                    <span>{method.text}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <Button
            className="w-full"
            size="sm"
            asChild
          >
            {/* fix: email поменять */}
            <a href="mailto:vlad@htmlbook.ru" >
              Написать сообщение
            </a>
          </Button>
        </div>

        {/* Разделитель */}
        <div className="my-8 border-t" aria-hidden />

        {/* Копирайт и дополнительная информация */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {currentYear} Моё портфолио. Все права защищены.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Сделано с ❤️ и кодом</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Обновлено сегодня</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}