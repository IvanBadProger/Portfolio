import type { ComponentProps, ReactNode } from "react";
import { Badge, type BadgeProps } from "./badge";
import { Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "../lib";

interface SectionProps extends ComponentProps<"section"> {
  id: string
}

export function Section({ children, className, ...rest }: SectionProps) {
  return (
    <section {...rest} className={cn('scroll-mt-24', className)}>
      {children}
    </section>
  )
}

interface SectionBadgeProps extends BadgeProps {
  icon?: LucideIcon
}

export function SectionBadge({ children, className, icon: Icon = Sparkles, variant = 'outline', ...rest }: SectionBadgeProps) {
  return (
    <Badge variant={variant} className={cn("animate-pulse", className)} {...rest}>
      <Icon className="h-4 w-4 text-primary animate-spin" />
      <span className="text-sm font-medium text-primary">
        {children}
      </span>
    </Badge>
  )
}

interface SectionTitleProps extends Omit<ComponentProps<'h2'>, 'children'> {
  children: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  align?: 'left' | 'center' | 'right';
  highlightStyles?: {
    bg?: string;
    color?: string;
    px?: string;
    py?: string;
    rounded?: string;
  };
}

export function SectionTitle({
  children,
  as: Tag = 'h2',
  align = 'center',
  highlightStyles = {},
  className,
  ...props
}: SectionTitleProps) {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  // Разбиваем строку на части: [Текст] и [Выделенный текст]
  const parts: ReactNode[] = [];
  const regex = /\[(.*?)\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(children)) !== null) {
    // Текст до выделения
    if (match.index > lastIndex) {
      parts.push(children.slice(lastIndex, match.index));
    }

    // Выделенный текст
    parts.push(
      <span
        key={match.index}
        className={cn(
          "bg-clip-text text-transparent bg-linear-to-r p-1",
          "from-primary via-primary/80 to-primary",
          "mx-1"
        )}
      >
        {match[1]}
      </span>
    );

    lastIndex = match.index + match[0].length;
  }

  // Остаток строки после последнего выделения
  if (lastIndex < children.length) {
    parts.push(children.slice(lastIndex));
  }

  return (
    <Tag
      className={cn(
        'text-4xl md:text-6xl font-bold tracking-tighter ',
        alignClasses[align],
        className
      )}
      {...props}
    >
      {parts.length > 0 ? parts : children}
    </Tag>
  );
}

interface SectionDescriptionProps extends ComponentProps<'p'> { }

export function SectionDescription({ children, className, ...rest }: SectionDescriptionProps) {
  return (
    <p className={cn("text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed", className)} {...rest}>
      {children}
    </p>
  )
}