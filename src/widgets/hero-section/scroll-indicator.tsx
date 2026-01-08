import { cn } from "@/shared/lib";
import { Button } from "@/shared/ui";
import { ArrowDown } from "lucide-react";

export const ScrollIndicator = ({ className }: { className?: string }) => (
  <Button
    size={'lg'}
    className={cn("rounded-full backdrop-blur-sm animate-bounce", className)}
    asChild
  >
    <a
      href="#about"
      aria-label="Прокрутить вниз"
      title='Прокрутить вниз'
    >
      <ArrowDown className="h-6 w-6" />
    </a>
  </Button>
);