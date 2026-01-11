import { Button } from "@/shared/ui";

interface ProjectButtonProps {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  variant?: 'default' | 'outline';
}

export const ProjectButton = ({ href, icon: Icon, children, variant = 'outline' }: ProjectButtonProps) => (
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