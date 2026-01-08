import { useTypingAnimation } from "@/shared/lib";

interface TypingTitleProps {
  texts: string[]
}
export function TypingTitle({ texts }: TypingTitleProps) {
  const { displayed } = useTypingAnimation(texts);

  return (
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tighter">
      <span className="bg-clip-text text-transparent bg-linear-to-r from-primary to-primary/80">
        {displayed}
      </span>
      <span className="text-primary animate-pulse font-light">&nbsp;|</span>
    </h1>
  )
}