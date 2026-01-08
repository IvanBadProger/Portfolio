import { useRotatingValue } from "@/shared/lib";

interface TechRotatingProps {
  techStack: string[]
}
export function TechRotating({ techStack }: TechRotatingProps) {
  const currentTech = useRotatingValue(techStack, 2000);

  return (
    <div className="h-16 mb-8">
      <p className="text-xl md:text-2xl text-muted-foreground">
        Специализируюсь на&nbsp;
        <span className="relative inline-block">
          <span className="font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">
            {currentTech}
          </span>
          <span className="absolute inset-0 bg-primary/20 rounded-lg blur-sm animate-ping" />
        </span>
      </p>
    </div>
  )
}