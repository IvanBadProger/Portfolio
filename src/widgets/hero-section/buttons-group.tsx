import { cn } from "@/shared/lib";
import { Button } from "@/shared/ui";

type Button = {
  text: string
  link: string
}

interface ButtonsGroupProps {
  className?: string,
  primaryButton: Button,
  outlineButton: Button
}

export function ButtonsGroup({ outlineButton, primaryButton, className }: ButtonsGroupProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row gap-4 justify-center mb-12", className)}>
      <Button asChild size={'xl'}>
        <a href={primaryButton.link}>{primaryButton.text}</a>
      </Button>
      <Button variant="outline" size={'xl'} asChild>
        <a href={outlineButton.link}>{outlineButton.text}</a>
      </Button>
    </div>
  )
}