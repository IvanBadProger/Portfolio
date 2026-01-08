import { cn } from "@/shared/lib";
import { type NavItemProps, NavItem } from "./nav-item";
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/shared/ui";
import { Menu } from "lucide-react";


export interface NavigationProps {
  items: Omit<NavItemProps, 'isActive'>[];
  activePath?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function BaseNavigation({
  items,
  activePath,
  className,
  orientation = 'horizontal'
}: NavigationProps) {
  return (
    <nav className={cn(
      'flex',
      orientation === 'horizontal'
        ? 'flex-row gap-1'
        : 'flex-col gap-2',
      className
    )}>
      {items.map((item) => (
        <NavItem
          key={item.href}
          {...item}
          isActive={activePath === item.href}
        />
      ))}
    </nav>
  );
}

export function Navigation({ className, ...rest }: NavigationProps) {
  return (
    <>
      <BaseNavigation
        {...rest}
        className={cn("hidden md:flex", className)}
      />

      {/* fix: это надо скрывать? или оно не создает лишних оберток? */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Открыть меню</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className={className}>
          <BaseNavigation
            {...rest}
            orientation="vertical"
          />
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}