import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui';
import type { LucideIcon } from 'lucide-react';

export interface NavItemProps {
  href: string;
  label: string;
  icon?: LucideIcon;
  isActive?: boolean;
}

export function NavItem({
  href,
  label,
  icon: Icon,
  isActive = false,
}: NavItemProps) {
  return (
    <Button
      asChild
      variant={'ghost'}
      size="sm"
      className={cn(
        'justify-start transition-all',
        isActive && 'bg-accent text-accent-foreground'
      )}
    >
      <a href={href}>
        {Icon && <Icon className="mr-2 h-4 w-4" />}
        {label}
      </a>
    </Button>
  );
}